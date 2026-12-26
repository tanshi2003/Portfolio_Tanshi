import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FaArrowUp, FaXmark, FaLinkedinIn, FaEnvelope, FaWhatsapp, FaRegMessage, FaMicrophone, FaVolumeHigh } from 'react-icons/fa6';
import VoiceMode, { primeSpeech, sayName } from './VoiceMode';

const CHAT_ENDPOINT = process.env.REACT_APP_PORTFOLIO_CHAT_ENDPOINT || 'https://wttaesvqoqwbnlcnwavz.supabase.co/functions/v1/portfolio-chat';
const WHATSAPP_NUMBER = process.env.REACT_APP_WHATSAPP_NUMBER || '917817822675';
const LINKEDIN_URL = 'https://www.linkedin.com/in/tanshi-khandelwal-30a1b8209';
const EMAIL = 'tanshikhandelwal03@gmail.com';

const topicActions = {
  experience: [{label:'Explore experience',href:'#experience'}],
  projects: [{label:'Explore all projects',href:'#projects'}],
  stack: [{label:'Explore tech stack',href:'#skills'}],
  collaboration: [{label:'Contact Tanshi',href:'#contact'}],
};

const projectDestinations = [
  { pattern:/saffron|restaurant platform|olive|food guide/, label:'View Saffron & Stone', href:'#project-saffron-stone' },
  { pattern:/framecheck|frame check|video qa/, label:'View FrameCheck', href:'#project-framecheck' },
  { pattern:/email ai agent|email assistant|inbox agent/, label:'View Email AI Agent', href:'#project-email-ai-agent' },
  { pattern:/telecrm|lead management crm/, label:'View TeleCRM', href:'#project-telecrm' },
  { pattern:/password manager|password vault/, label:'View Password Manager', href:'#project-password-manager' },
  { pattern:/lost and found|lost-found portal|django portal/, label:'View Lost and Found Portal', href:'#project-lost-and-found-portal' },
  { pattern:/sunset point|hotel/, label:'View Sunset Point Hotel', href:'#project-sunset-point-hotel' },
  { pattern:/tic tac toe/, label:'View Tic Tac Toe', href:'#project-tic-tac-toe-game' },
  { pattern:/snake game/, label:'View Snake Game', href:'#project-snake-game' },
  { pattern:/rock paper scissors/, label:'View Rock Paper Scissors', href:'#project-rock-paper-scissors' },
];

const getActions = (prompt, reply='') => {
  const text = `${prompt} ${reply}`.toLowerCase();
  const specificProjects = projectDestinations.filter(item => item.pattern.test(text)).slice(0,3);
  const actions = [];
  if (/experience|career|intern|qualitest|pedestal|google project/.test(text)) actions.push(...topicActions.experience);
  if (/tech stack|technolog|skill|language|framework|database|react|node|python|gemini|rag|fastapi|supabase/.test(text)) actions.push(...topicActions.stack);
  if (/collaborat|hire|contact|available|opportunit/.test(text)) actions.push(...topicActions.collaboration);
  actions.push(...specificProjects);
  if (!actions.length && /project|built|developed/.test(text)) actions.push(...topicActions.projects);
  if (!actions.length) actions.push(...topicActions.projects, ...topicActions.experience);
  return actions.filter((action,index,self)=>self.findIndex(item=>item.href===action.href)===index);
};

const renderMessageText = (content) => content.split('\n').map((line,index,lines) => {
  const bullet = /^\s*(?:\*|-|•)\s+/.test(line);
  const cleanLine = line.replace(/^\s*(?:\*|-|•)\s+/, '');
  const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return <React.Fragment key={index}>
    {bullet && <span className="portfolio-chat-bullet">• </span>}
    {parts.map((part,partIndex) => part.startsWith('**') && part.endsWith('**')
      ? <strong key={partIndex}>{part.slice(2,-2)}</strong>
      : <React.Fragment key={partIndex}>{part.replace(/\*\*/g,'')}</React.Fragment>)}
    {index < lines.length-1 && <br/>}
  </React.Fragment>;
});

const topics = [
  ['Experience', 'Tell me about Tanshi’s engineering experience.'],
  ['Projects', 'Which AI and full-stack projects has she built?'],
  ['Tech stack', 'What technologies does Tanshi work with?'],
  ['Collaboration', 'How can a recruiter or team collaborate with Tanshi?'],
];

export default function PortfolioAssistant() {
  const [open,setOpen] = useState(false);
  const [input,setInput] = useState('');
  const [busy,setBusy] = useState(false);
  const [listening,setListening] = useState(false);
  const [voiceStatus,setVoiceStatus] = useState('');
  const [position,setPosition] = useState({x:0,y:0});
  const dragRef = useRef({active:false,startX:0,startY:0,originX:0,originY:0,moved:false});
  const recognitionRef = useRef(null);
  const [messages,setMessages] = useState([{role:'assistant',content:"Hi! I'm Tanshi's AI portfolio assistant. Ask me about her experience, projects, engineering skills, or the kind of problems she enjoys solving. You can write in your preferred language."}]);
  const [voiceOpen,setVoiceOpen] = useState(false);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const busyRef = useRef(false);
  const closeVoice = useCallback(()=>setVoiceOpen(false),[]);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const beginDrag = (event) => {
    if (event.target.closest('button, a, input') && event.target !== event.currentTarget) return;
    dragRef.current = {active:true,startX:event.clientX,startY:event.clientY,originX:position.x,originY:position.y,moved:false};
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const beginLauncherDrag = (event) => {
    dragRef.current = {active:true,startX:event.clientX,startY:event.clientY,originX:position.x,originY:position.y,moved:false};
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const moveDrag = (event) => {
    if (!dragRef.current.active) return;
    const dx=event.clientX-dragRef.current.startX, dy=event.clientY-dragRef.current.startY;
    if (Math.abs(dx)+Math.abs(dy)>5) dragRef.current.moved=true;
    if (dragRef.current.moved) setPosition({x:dragRef.current.originX+dx,y:dragRef.current.originY+dy});
  };
  const endDrag = () => { dragRef.current.active=false; };
  const toggleAssistant = () => { if (dragRef.current.moved) { dragRef.current.moved=false; return; } setOpen(value=>!value); };
  const startVoice = () => {
    const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setVoiceStatus('Voice input is not supported here. Try Chrome.'); return; }
    if (listening) { recognitionRef.current?.stop(); return; }
    const recognition=new SpeechRecognition();
    recognition.lang=navigator.language||'en-IN';
    recognition.interimResults=true;
    recognition.continuous=false;
    recognition.onstart=()=>{setListening(true);setVoiceStatus('Listening… speak your question');};
    recognition.onresult=(event)=>setInput(Array.from(event.results).map(result=>result[0].transcript).join(' '));
    recognition.onerror=(event)=>setVoiceStatus(event.error==='not-allowed'?'Microphone permission was blocked. Allow it in browser settings.':'Voice input stopped. Please try again.');
    recognition.onend=()=>{setListening(false);setVoiceStatus('Voice note ready. Review it, then tap send.');};
    recognitionRef.current=recognition;
    recognition.start();
  };
  const speak = (content) => {
    if (!('speechSynthesis' in window)) { setVoiceStatus('Voice playback is not supported here.'); return; }
    window.speechSynthesis.cancel();
    const lang=/[\u0900-\u097F]/.test(content)?'hi-IN':navigator.language||'en-IN';
    const utterance=new SpeechSynthesisUtterance(sayName(content,lang));
    utterance.lang=lang;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => { if(open) { endRef.current?.scrollIntoView({behavior:'smooth'}); inputRef.current?.focus(); } },[open,messages,busy]);
  useEffect(() => () => { recognitionRef.current?.abort(); window.speechSynthesis?.cancel(); }, []);

  // Returns the reply text so voice mode can read it aloud.
  const send = async (value=input, options={}) => {
    const message=value.trim();
    if(!message || busyRef.current) return null;
    const history=messagesRef.current.slice(-10).map(({role,content})=>({role,content}));
    setMessages(current=>[...current,{role:'user',content:message}]);
    setInput('');
    busyRef.current=true;
    setBusy(true);
    try {
      const response=await fetch(CHAT_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:options.voice?`${message}\n\n(Voice call: reply in at most 3 short spoken sentences, warm, direct and confident, in natural everyday words. No filler sounds like hmm or um, no lists or markdown.)`:message,history})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||'The assistant could not respond.');
      const reply=data.reply||'I could not form a response just now. Please try again.';
      setMessages(current=>[...current,{role:'assistant',content:reply,actions:getActions(message,reply)}]);
      return reply;
    } catch(error) {
      const problem=error.message||'Connection issue. Please try again in a moment.';
      setMessages(current=>[...current,{role:'assistant',content:problem}]);
      return problem;
    } finally { busyRef.current=false; setBusy(false); }
  };
  const openVoice = () => { recognitionRef.current?.abort(); primeSpeech(); setVoiceOpen(true); };

  const openProjectLink = (event, href) => {
    if (href.startsWith('#project-')) {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent('portfolio:open-project', { detail: { slug: href.slice('#project-'.length) } }));
    }
    setOpen(false);
  };

  return (
    <div className="xc" style={{ transform: `translate3d(${position.x}px,${position.y}px,0)` }}>
      {open && (
        <section className="xc-panel" role="dialog" aria-label="Tanshi's AI portfolio assistant">
          <header className="xc-head" onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
            <div><strong>Ask about Tanshi</strong><span>AI assistant</span></div>
            <button type="button" className="xc-icon" onClick={() => setOpen(false)} aria-label="Close assistant"><FaXmark /></button>
          </header>

          <div className="xc-topics">
            <span>ASK ABOUT</span>
            {topics.map(([label, prompt]) => <button type="button" key={label} disabled={busy} onClick={() => send(prompt)}>{label}</button>)}
          </div>

          <div className="xc-log" aria-live="polite">
            {messages.map((item, index) => (
              <div className={`xc-msg is-${item.role}`} key={index}>
                <p>{renderMessageText(item.content)}</p>
                {item.role === 'assistant' && index > 0 && (
                  <div className="xc-meta">
                    <button type="button" onClick={() => speak(item.content)} aria-label="Read response aloud"><FaVolumeHigh aria-hidden="true" /> Listen</button>
                    {item.actions?.map((action) => <a key={action.href} href={action.href} onClick={(event) => openProjectLink(event, action.href)}>{action.label}</a>)}
                  </div>
                )}
              </div>
            ))}
            {busy && <div className="xc-msg is-assistant"><p className="xc-wait">Thinking…</p></div>}
            <div ref={endRef} />
          </div>

          <form className="xc-form" onSubmit={(event) => { event.preventDefault(); send(); }}>
            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Tanshi" aria-label="Ask the portfolio assistant" maxLength={2000} />
            <button type="button" className={`xc-icon ${listening ? 'is-on' : ''}`} onClick={startVoice} aria-label={listening ? 'Stop dictation' : 'Dictate a question'}><FaMicrophone /></button>
            {input.trim() ? (
              <button key="send" type="submit" className="xc-go" disabled={busy} aria-label="Send message"><FaArrowUp /></button>
            ) : (
              <button key="talk" type="button" className="xc-go xc-talk" onClick={openVoice} aria-label="Start voice chat" title="Talk">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 10v4M9 6v12M14 9v6M19 7v10" /></svg>
              </button>
            )}
          </form>
          {voiceStatus && <p className="xc-status" role="status">{voiceStatus}</p>}

          <footer className="xc-foot">
            <a href={`mailto:${EMAIL}`}><FaEnvelope aria-hidden="true" /> Email</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /> LinkedIn</a>
            {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
          </footer>
        </section>
      )}
      {voiceOpen && <VoiceMode ask={send} onClose={closeVoice} />}
      <button type="button" className="xc-launch" onPointerDown={beginLauncherDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onClick={toggleAssistant} aria-label={open ? 'Close AI assistant' : 'Chat with Tanshi’s AI assistant'} aria-expanded={open}>
        {open ? <FaXmark /> : <><FaRegMessage aria-hidden="true" /> Chat</>}
      </button>
    </div>
  );
}
