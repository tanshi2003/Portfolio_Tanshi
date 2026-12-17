import React, { useEffect, useRef, useState } from 'react';
import { FaArrowUp, FaRobot, FaXmark, FaLinkedinIn, FaEnvelope, FaWhatsapp, FaRegMessage, FaArrowRight, FaMicrophone, FaVolumeHigh } from 'react-icons/fa6';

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
  { pattern:/hotel management|hotel system/, label:'View Hotel Management System', href:'#project-hotel-management-system' },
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

const starterPrompts = [
  'Tell me about Tanshi’s engineering experience.',
  'Which AI and full-stack projects has she built?',
  'What technologies does she work with?',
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
    const utterance=new SpeechSynthesisUtterance(content);
    utterance.lang=navigator.language||'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => { if(open) { endRef.current?.scrollIntoView({behavior:'smooth'}); inputRef.current?.focus(); } },[open,messages,busy]);
  useEffect(() => () => { recognitionRef.current?.abort(); window.speechSynthesis?.cancel(); }, []);

  const send = async (value=input) => {
    const message=value.trim();
    if(!message || busy) return;
    const next=[...messages,{role:'user',content:message}];
    setMessages(next);
    setInput('');
    if(!CHAT_ENDPOINT) {
      setMessages([...next,{role:'assistant',content:'The AI service is not connected yet. Please use the direct contact links below for now.'}]);
      return;
    }
    setBusy(true);
    try {
      const response=await fetch(CHAT_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,history:messages.filter(item=>item.role==='user'||item.role==='assistant').slice(-10).map(({role,content})=>({role,content}))})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||'The assistant could not respond.');
      const reply=data.reply||'I could not form a response just now. Please try again.';
      setMessages(current=>[...current,{role:'assistant',content:reply,actions:getActions(message,reply)}]);
    } catch(error) {
      setMessages(current=>[...current,{role:'assistant',content:error.message||'Connection issue. Please try again in a moment.'}]);
    } finally { setBusy(false); }
  };

  return <div className="portfolio-assistant" style={{transform:"translate3d("+position.x+"px,"+position.y+"px,0)"}}>
    {open&&<section className={`portfolio-chat-panel ${messages.length===1&&!busy?"is-fresh":"has-conversation"}`} role="dialog" aria-label="Tanshi's AI portfolio assistant">
      <header className="portfolio-chat-header" onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} title="Drag to move the assistant">
        <div className="portfolio-chat-avatar"><FaRobot/></div>
        <div><strong>Portfolio assistant</strong><span><i/> AI-powered · Multilingual</span></div>
        <button type="button" onPointerDown={event=>event.stopPropagation()} onClick={()=>setOpen(false)} aria-label="Close assistant"><FaXmark/></button>
      </header>
      <div className="portfolio-chat-context"><span>ASK ABOUT</span>{['Experience','Projects','Tech stack','Collaboration'].map((topic) => <button type="button" key={topic} onClick={() => send(({Experience:'Tell me about Tanshi’s engineering experience.',Projects:'Which AI and full-stack projects has she built?', 'Tech stack':'What technologies does Tanshi work with?',Collaboration:'How can a recruiter or team collaborate with Tanshi?'})[topic])}>{topic}</button>)}</div>
      <div className="portfolio-chat-messages" aria-live="polite">
        {messages.map((item,index)=><div className={`portfolio-chat-message ${item.role}`} key={index}><span>{item.role==='assistant'?'AI':'YOU'}</span><p>{renderMessageText(item.content)}</p>{item.role==='assistant'&&<button type="button" className="portfolio-chat-speak" onClick={()=>speak(item.content)} aria-label="Read response aloud"><FaVolumeHigh/> Listen</button>}{item.role==='assistant'&&item.actions?.length>0&&<div className="portfolio-chat-actions">{item.actions.map(action=><a key={action.href} href={action.href} onClick={event=>{if(action.href.startsWith('#project-')){event.preventDefault();window.dispatchEvent(new CustomEvent('portfolio:open-project',{detail:{slug:action.href.slice('#project-'.length)}}));}setOpen(false);}}>{action.label}<FaArrowRight/></a>)}</div>}</div>)}
        {busy&&<div className="portfolio-chat-message assistant"><span>AI</span><p className="portfolio-chat-typing">Thinking<span>.</span><span>.</span><span>.</span></p></div>}
        {messages.length===1&&<div className="portfolio-chat-prompts">{starterPrompts.map(prompt=><button type="button" key={prompt} onClick={()=>send(prompt)}>{prompt}<b>↗</b></button>)}</div>}
        <div ref={endRef}/>
      </div>
      <form className="portfolio-chat-form" onSubmit={event=>{event.preventDefault();send();}}>
        <input ref={inputRef} value={input} onChange={event=>setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Ask the portfolio assistant" maxLength={2000}/>
        <button type="button" className={"portfolio-chat-mic "+(listening?"is-listening":"")} onClick={startVoice} aria-label={listening?"Stop voice input":"Ask by voice"}><FaMicrophone/></button><button type="submit" disabled={!input.trim()||busy} aria-label="Send message"><FaArrowUp/></button>
      </form>
      {voiceStatus&&<div className="portfolio-chat-voice-status" role="status">{voiceStatus}</div>}
      <footer className="portfolio-chat-contact">
        <span>WANT TO CONNECT?</span>
        <a href={`mailto:${EMAIL}`} aria-label="Email Tanshi"><FaEnvelope/> Email</a>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn"><FaLinkedinIn/> LinkedIn</a>
        {WHATSAPP_NUMBER&&<a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g,'')}`} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp"><FaWhatsapp/> WhatsApp</a>}
      </footer>
    </section>}
    <button type="button" className={`portfolio-chat-launcher ${open?'is-open':''}`} onPointerDown={beginLauncherDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onClick={toggleAssistant} aria-label={open?'Close AI assistant':'Chat with Tanshi’s AI assistant'} aria-expanded={open}>
      {open?<FaXmark/>:<><FaRegMessage/><span>Ask my AI</span><i/></>}
    </button>
  </div>;
}
