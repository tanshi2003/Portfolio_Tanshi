import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const Recognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;

// Safari only allows speech that starts from a tap, so unlock it on the opening click.
export const primeSpeech = () => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(''));

// Written "Tanshi", said तन्शी ("Tun-shee"). Only the spoken audio is respelled.
export const sayName = (text, language) => text.replace(/\bTanshi(?:'s|’s)?\b/gi, (word) => {
  const owns = /['’]s$/i.test(word);
  if (language.startsWith('hi')) return owns ? 'तन्शी की' : 'तन्शी';
  return owns ? "Tunshee's" : 'Tunshee';
});

const spokenText = (text) => text
  .replace(/https?:\/\/\S+/g, '')
  .replace(/[*_`#]+/g, '')
  .replace(/^\s*[-•]\s+/gm, '');

// The most human-sounding voice this browser has for the language.
const pickVoice = (language) => {
  const voices = window.speechSynthesis.getVoices?.() || [];
  const base = language.slice(0, 2);
  const score = (voice) => (voice.lang === language ? 3 : 0) + (/natural|neural|online/i.test(voice.name) ? 6 : 0)
    + (/google/i.test(voice.name) ? 4 : 0) + (/female|heera|neerja|swara|zira|aria|jenny|samantha/i.test(voice.name) ? 2 : 0);
  return voices.filter((voice) => voice.lang?.startsWith(base)).sort((a, b) => score(b) - score(a))[0];
};


// Some PCs default to a device that records the computer's own sound instead of the person.
const notAMic = /stereo mix|what u hear|loopback|wave out|cable output/i;

const openMicrophone = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  if (!notAMic.test(stream.getAudioTracks?.()[0]?.label || '')) return { stream, switched: false };
  const inputs = (await navigator.mediaDevices.enumerateDevices())
    .filter((device) => device.kind === 'audioinput' && !['default', 'communications'].includes(device.deviceId) && !notAMic.test(device.label));
  const mic = inputs.find((device) => /mic|headset/i.test(device.label)) || inputs[0];
  if (!mic) return { stream, switched: false };
  stream.getTracks().forEach((track) => track.stop());
  return { stream: await navigator.mediaDevices.getUserMedia({ audio: { deviceId: { exact: mic.deviceId } } }), switched: true };
};

const switchAdvice = 'Your browser is set to record computer sound. Open chrome://settings/content/microphone, choose your Microphone instead of Stereo Mix, then reload this page.';

// Phones cannot share the microphone between a level meter and speech recognition.
const canMeter = () => !/android|iphone|ipad|mobile/i.test(navigator.userAgent);

const labels = {
  listening: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking. Tap the circle to interrupt.',
  paused: 'Paused. Tap the circle to talk.',
};

export default function VoiceMode({ ask, onClose }) {
  const [status, setStatus] = useState('paused');
  const [heard, setHeard] = useState('');
  const [reply, setReply] = useState('');
  const [problem, setProblem] = useState('');
  const turnRef = useRef(0);
  const recognitionRef = useRef(null);
  const utterancesRef = useRef([]);
  const askRef = useRef(ask);
  askRef.current = ask;
  const closeRef = useRef(null);
  const orbRef = useRef(null);
  const meterRef = useRef(null);
  const timerRef = useRef([]);
  const retryRef = useRef(0);

  const releaseMic = useCallback(() => {
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];
    const meter = meterRef.current;
    meterRef.current = null;
    if (!meter) return;
    cancelAnimationFrame(meter.frame);
    meter.stream.getTracks().forEach((track) => track.stop());
    meter.context?.close?.();
    orbRef.current?.style.removeProperty('--level');
  }, []);

  // Drives the circle from the real microphone signal, and remembers the loudest moment.
  const startMeter = (stream) => {
    const meter = { stream, frame: 0, peak: 0, context: null, label: stream.getAudioTracks?.()[0]?.label || 'your default microphone' };
    meterRef.current = meter;
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    meter.context = new Context();
    meter.context.resume?.();
    const analyser = meter.context.createAnalyser();
    analyser.fftSize = 512;
    meter.context.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      const level = Math.sqrt(data.reduce((sum, value) => sum + (value - 128) ** 2, 0) / data.length) / 128;
      meter.peak = Math.max(meter.peak, level);
      orbRef.current?.style.setProperty('--level', Math.min(1, level * 7).toFixed(3));
      meter.frame = requestAnimationFrame(tick);
    };
    tick();
  };

  // Every new turn makes callbacks from older turns do nothing.
  const stop = useCallback(() => {
    turnRef.current += 1;
    recognitionRef.current?.abort();
    window.speechSynthesis?.cancel();
    releaseMic();
  }, [releaseMic]);

  const listen = useCallback(async () => {
    stop();
    const turn = turnRef.current;
    const Engine = Recognition();
    const fail = (text) => { if (turn === turnRef.current) { setStatus('paused'); setProblem(text); } };
    setProblem('');
    setHeard('');
    if (!Engine || !window.speechSynthesis) { fail('This browser cannot do voice chat. Open the site in Google Chrome or Edge.'); return; }

    let track = null;
    let wrongDefault = false;
    // Ask for the microphone first, so a blocked or missing mic gives a clear reason.
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const { stream, switched } = await openMicrophone();
        wrongDefault = switched || notAMic.test(stream.getAudioTracks?.()[0]?.label || '');
        if (switched) track = stream.getAudioTracks()[0];
        if (turn === turnRef.current && canMeter()) { try { startMeter(stream); } catch { /* the meter is optional */ } }
        else stream.getTracks().forEach((track) => track.stop());
      } catch (error) {
        fail(error.name === 'NotFoundError' ? 'No microphone was found on this device.' : 'The microphone is blocked. Allow it from the icon in the address bar, then tap the circle.');
        return;
      }
    }
    if (turn !== turnRef.current) return;

    const recognition = new Engine();
    recognition.lang = navigator.language || 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = true;
    let transcript = '';
    let failed = false;

    recognition.onresult = (event) => {
      transcript = Array.from(event.results).map((result) => result[0].transcript).join('');
      if (turn !== turnRef.current) return;
      setHeard(transcript);
      retryRef.current = 0;
      // A pause of about a second and a half means the sentence is finished.
      timerRef.current.forEach(clearTimeout);
      timerRef.current = [setTimeout(() => recognition.stop(), 1500)];
    };
    recognition.onerror = (event) => {
      // Silence is not a failure: onend starts listening again.
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      failed = true;
      const reasons = {
        'not-allowed': 'The microphone is blocked. Allow it from the icon in the address bar.',
        'service-not-allowed': 'This browser has speech recognition switched off. Try Google Chrome.',
        'audio-capture': 'No working microphone was found.',
        network: 'The speech service could not be reached. Check your internet, or try Google Chrome.',
      };
      fail(reasons[event.error] || `Voice recognition stopped (${event.error}). Tap the circle to try again.`);
    };
    recognition.onend = async () => {
      if (turn !== turnRef.current || failed) return;
      const meter = meterRef.current;
      if (!transcript.trim()) {
        if (retryRef.current < 2) { retryRef.current += 1; listen(); return; }
        retryRef.current = 0;
        releaseMic();
        if (wrongDefault) fail(switchAdvice);
        else if (!meter?.context) fail("I didn't catch anything. Tap the circle and speak.");
        else if (meter.peak < 0.02) fail(`No sound is coming from "${meter.label}". Unmute it or choose another input in Windows sound settings, then tap the circle.`);
        else fail('Your microphone works, but the browser returned no words. Check your internet, use Google Chrome, then tap the circle.');
        return;
      }
      releaseMic();
      setStatus('thinking');
      const language = (text) => (/[\u0900-\u097F]/.test(text) ? 'hi-IN' : navigator.language || 'en-IN');
      const say = (text, rate = 1, pitch = 1) => {
        const lang = language(text);
        const utterance = new SpeechSynthesisUtterance(sayName(text, lang));
        utterance.lang = lang;
        const voice = pickVoice(utterance.lang);
        if (voice) utterance.voice = voice;
        utterance.rate = rate;
        utterance.pitch = pitch;
        return utterance;
      };
      const answer = await askRef.current(transcript, { voice: true });
      if (turn !== turnRef.current) return;
      if (!answer) { setStatus('paused'); return; }
      setReply(spokenText(answer));
      setStatus('speaking');

      // Speak sentence by sentence: Chrome cuts off very long utterances.
      const sentences = spokenText(answer).match(/[^.!?।\n]+[.!?।]*/g)?.filter((part) => part.trim()) || [answer];
      // Held in a ref: Chrome drops the end event of an utterance that gets garbage collected.
      utterancesRef.current = sentences.map((sentence, index) => {
        const utterance = say(sentence.trim(), 0.96 + Math.random() * 0.1, 0.97 + Math.random() * 0.08);
        if (index === sentences.length - 1) utterance.onend = () => { if (turn === turnRef.current) listen(); };
        window.speechSynthesis.speak(utterance);
        return utterance;
      });
    };

    recognitionRef.current = recognition;
    setStatus('listening');
    try {
      // Newer Chrome can listen to a chosen microphone; others use the default one.
      try { if (track) recognition.start(track); else recognition.start(); } catch { recognition.start(); }
    } catch { fail('Voice recognition could not start. Tap the circle to try again.'); }
  }, [stop, releaseMic]); // eslint-disable-line react-hooks/exhaustive-deps

  const onOrb = () => {
    if (status === 'listening') { recognitionRef.current?.stop(); return; }
    if (status !== 'thinking') listen();
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    // A short delay, so a development double-mount never starts two recognisers at once.
    const start = setTimeout(listen, 200);
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(start);
      stop();
      window.removeEventListener('keydown', onKey);
      previousFocus?.focus?.();
    };
  }, [listen, stop, onClose]);

  return createPortal(
    <div className="x-voice" role="dialog" aria-modal="true" aria-label="Voice chat">
      <button type="button" ref={orbRef} className={`x-orb is-${status}`} onClick={onOrb} aria-label={status === 'listening' ? 'Finish speaking' : 'Talk'}><span /></button>
      <p className="x-voice-status" role="status">{problem || labels[status]}</p>
      <p className="x-voice-heard">{heard}</p>
      <p className="x-voice-reply">{status === 'listening' ? '' : reply}</p>
      <button type="button" ref={closeRef} className="x-voice-end" onClick={onClose}>End voice chat</button>
    </div>,
    document.body
  );
}
