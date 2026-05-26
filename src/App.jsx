import React, { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart, MapPin, Music, PartyPopper,
  Send, Sparkles, Utensils, X, Volume2, VolumeX, ChevronDown, ExternalLink
} from "lucide-react";

// ─── CONFIG ───────────────────────────────────────────────────
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzVex4v5TCs738ttNTxS8TL5H4UmSgyFuJ2Yaggpzyz37_w9BmsR76pLGi_zI9wSOPNvg/exec";
const WEDDING_DATE = new Date("2027-03-13T14:00:00+00:00");

// ─── FOTOS PAREJA ─────────────────────────────────────────────
const coupleSlides = [
  { src: "/imagen-1.jpeg",  caption: "Dicen que  veces el amor es inalcanzable...pero nosotros hemos conseguimos tocarlo con los dedos." },
  { src: "/imagen-2.jpeg",  caption: "Porque esta historia siempre fue un viaje a nuestros origenes." },
  { src: "/imagen-3.jpeg",  caption: "Cada mirada formó el hogar al que siempre quisimos volver." },
  { src: "/imagen-4.jpeg",  caption: "Juntos, cualquier lugar del mundo se ve como el lugar correcto." },
  { src: "/imagen-5.jpeg",  caption: "Encontramos el camino para recorrerlo siempre el uno al lado del otro." },
  { src: "/imagen-6.jpeg",  caption: "Y la evidente felicidad solo necesitaba de un pequeño gesto." },
  { src: "/imagen-7.jpeg",  caption: "Donde cada sonrisa es capaz de sacar por si sola otra sonrisa." },
  { src: "/imagen-8.jpeg",  caption: "el viaje de nuestras vidas resulto que no estaba tan lejos." },
  { src: "/imagen-9.jpeg",  caption: "Confidencias, afinidad, complicidad, miradas que lo dicen todo." },
  { src: "/imagen-10.jpeg",  caption: "Mil recuerdos, mil momentos, mil historias vividas y mil por vivir." },
  { src: "/imagen-11.jpeg",  caption: "Y así, sin buscarlo, apareciste tú." },
  { src: "/imagen-12.jpeg",  caption: "Porque en realidad todo estaba ya escrito..." },
];

// ─── FOTOS HOTEL (las tuyas propias) ─────────────────────────
const hotelSlides = [
  { src: "/hotel-00.jpg", info: "Atardecer mágico sobre el hotel — luz dorada única en la isla." },
  { src: "/hotel-01.jpg", info: "Arquitectura mudéjar fusionada con el paisaje volcánico." },
  { src: "/hotel-02.jpg", info: "Entrada principal del resort, arquitectura colonial canaria." },
  { src: "/hotel-03.jpg", info: "Vista aerea del complejo y zonas de ocio." },
  { src: "/hotel-04.jpg", info: "Piscina principal rodeada de palmeras y tumbonas privadas." },
  { src: "/hotel-05.jpg", info: "Piscina nocturna: el after party más elegante de Fuerteventura." },
  { src: "/hotel-06.jpg", info: "Playa privada de arena blanca a metros de la piscina." },
  { src: "/hotel-07.jpg", info: "Zonas de descanso y relax que te invitan a desconectar.." },
  { src: "/hotel-08.jpg", info: "Espacios para degustar la gastronomia de la isla y perderse en sus aromas" },
  { src: "/hotel-09.jpg", info: "Habitaciones de lujo con encanto y olor a sal" },
  { src: "/hotel-10.jpg", info: "Ambientes de celebracion en un entorno unico." },
  { src: "/hotel-11.jpg", info: "Cuidamos el detalle para hacer de los momentos historias inolvidables." },
];

// ─── PUNTOS DE INTERÉS ────────────────────────────────────────
const interestPoints = [
  { e:"💍", name:"Secrets Bahía Real",    type:"Celebración",  url:"https://www.hyattinclusivecollection.com/en/resorts-hotels/secrets/spain/bahia-real-resort-spa/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness&partner=5152&utm_content=bahiareal&tc_alt=105969",  top:"43%", left:"70%", desc:"El escenario de nuestra boda. Resort 5★ adults-only en primera línea." },
  { e:"🏖", name:"Dunas de Corralejo",    type:"Paisaje",       url:"https://www.visitfuerteventura.com/espacios-naturales/fuerteventura/parque-natural-dunas-de-corralejo/",                               top:"53%", left:"72%", desc:"Parque Natural. Dunas de arena blanca de fama mundial, a 3 km del hotel." },
  { e:"🏝", name:"Isla de Lobos",         type:"Excursión",     url:"https://www.visitfuerteventura.com/senderismo/fuerteventura/islote-de-lobos/",                                          top:"25%", left:"80%", desc:"Reserva natural virgen. Ferry de 15 min desde el puerto de Corralejo." },
  { e:"🌊", name:"Grandes Playas",        type:"Playa",         url:"https://www.visitfuerteventura.com/playas/fuerteventura/grandes-playas-de-corralejo/", top:"48%", left:"76%", desc:"Las playas más espectaculares del norte de la isla." },
  { e:"🌅", name:"El Cotillo",            type:"Atardecer",     url:"https://www.visitfuerteventura.com/surf/fuerteventura/el-cotillo/", top:"31%", left:"34%", desc:"Lagunas turquesa y encanto pesquero a 30 min en coche." },
  { e:"🏰", name:"Betancuria",            type:"Cultura",       url:"https://www.visitfuerteventura.com/lugares-con-encanto/fuerteventura/villa-de-betancuria/",              top:"65%", left:"48%", desc:"La capital histórica. Arquitectura colonial y gastronomía canaria." },
  { e:"🗻", name:"Morro Velosa",          type:"Mirador",       url:"https://www.visitfuerteventura.com/miradores/fuerteventura/mirador-de-morro-velosa/", top:"60%", left:"52%", desc:"Mirador con vistas panorámicas de toda la isla." },
  { e:"🐠", name:"Ajuy",                  type:"Excursión",     url:"https://www.google.com/maps/search/?api=1&query=Ajuy+Fuerteventura",   top:"71%", left:"40%", desc:"Cuevas volcánicas y el punto más antiguo de la isla." },
];

// ─── TIMELINE ─────────────────────────────────────────────────
const timeline = [
  { time:"14:00", title:"Ceremonia",   icon:Heart },
  { time:"15:00", title:"Aperitivo",      icon:Sparkles },
  { time:"16:30", title:"Banquete",      icon:Utensils },
  { time:"19:15", title:"Corte de Tarta",      icon:PartyPopper, note:"Momento dulce que simboloza la union en lo bueno y en lo mejor"  },
  { time:"20:00", title:"Party", icon:Music, note:"Hasta que el cuerpo aguante (las 00:00 como mucho)" },
];

const nearbyStays = [
  { name:"Hotel Riu Palace Tres Islas", distance:"4–6 min en coche", stars:5, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80" },
  { name:"Barceló Corralejo Bay",       distance:"5–8 min en coche", stars:4, img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=80" },
  { name:"H10 Ocean Suites",            distance:"6–9 min en coche", stars:4, img:"https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=700&q=80" },
  { name:"Avanti Lifestyle Hotel",      distance:"7–10 min en coche",stars:4, img:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=700&q=80" },
];

// ORDEN: 0-Sobre 1-Hero 2-Galería 3-Fuerteventura 4-Hotel 5-Ritmo 6-RSVP 7-Gracias
const SLIDE_IDS = ["cover","hero","gallery","island","venue","details","rsvp","farewell"];
const clamp = (v,a,b) => Math.min(Math.max(v,a),b);

// ─── CSS GLOBAL ───────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;700&family=Cormorant+Garamond:wght@300;400;600&family=Parisienne&family=Inter:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{height:100%;font-size:16px}
body{height:100%;background:#0d0a07;font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overscroll-behavior:none;-webkit-tap-highlight-color:transparent}
#root{height:100%}
.lx{font-family:'Bodoni Moda',serif;letter-spacing:-.04em}
.sr{font-family:'Cormorant Garamond',serif}
.sc{font-family:'Parisienne',cursive}
.slides-container{position:fixed;inset:0;overflow:hidden;background:#0d0a07}
.inp{width:100%;border-radius:14px;border:1.5px solid rgba(185,147,86,.35);background:rgba(255,255,255,.1);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);padding:14px 16px;color:#fff;font-family:'Inter',sans-serif;font-size:16px;outline:none;transition:border-color .2s,background .2s;-webkit-appearance:none;appearance:none}
.inp::placeholder{color:rgba(255,255,255,.38)}
.inp:focus{border-color:rgba(185,147,86,.75);background:rgba(255,255,255,.16)}
.inp option{background:#1a1209;color:#fff}
textarea.inp{resize:none}
.btn-dark{display:inline-flex;align-items:center;gap:8px;border-radius:9999px;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.22);color:#fff;padding:13px 22px;font-size:14px;letter-spacing:.06em;font-family:'Inter',sans-serif;cursor:pointer;transition:background .2s;-webkit-appearance:none}
.btn-gold{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:9999px;background:linear-gradient(135deg,#b87d2a,#e5c56d,#9a6d18);border:none;color:#fff;padding:15px 28px;font-size:14px;letter-spacing:.1em;font-weight:500;font-family:'Inter',sans-serif;cursor:pointer;box-shadow:0 8px 30px rgba(185,147,86,.4);transition:opacity .2s,transform .1s;-webkit-appearance:none;width:100%}
.btn-gold:disabled{opacity:.45;cursor:not-allowed}
.btn-gold:active{transform:scale(.98)}
.btn-outline{display:inline-flex;align-items:center;gap:8px;border-radius:9999px;border:1.5px solid rgba(255,255,255,.2);background:transparent;color:rgba(255,255,255,.55);padding:12px 24px;font-size:13px;letter-spacing:.12em;font-family:'Inter',sans-serif;cursor:pointer;transition:border-color .2s,color .2s;-webkit-appearance:none}
.particle{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(255,224,140,.9);box-shadow:0 0 20px rgba(255,220,130,.8);animation:floatUp 8s infinite ease-in-out;pointer-events:none}
@keyframes floatUp{0%{transform:translateY(30px) scale(.4);opacity:0}15%{opacity:1}80%{opacity:.7}100%{transform:translateY(-200px) scale(1.2);opacity:0}}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(185,147,86,.4);border-radius:2px}
.dot{height:6px;border-radius:3px;transition:all .4s;background:rgba(255,255,255,.35)}
.dot.on{background:#e5c56d}
.glass{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:22px;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.divider{height:1px;background:linear-gradient(to right,transparent,rgba(185,147,86,.5),transparent)}
.tag{font-size:10px;letter-spacing:.45em;text-transform:uppercase;color:rgba(185,147,86,.7)}
`;

// ─── HELPERS ──────────────────────────────────────────────────
function Particles() {
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:1,overflow:"hidden"}}>
      {Array.from({length:12}).map((_,i)=>(
        <div key={i} className="particle" style={{left:`${(i*8.3)%100}%`,bottom:`${(i*9)%50}%`,animationDelay:`${i*.6}s`,animationDuration:`${7+(i%4)}s`}}/>
      ))}
    </div>
  );
}

function AudioPlayer({ playing, muted }) {
  const ref=useRef(null), started=useRef(false);
  useEffect(()=>{
    const a=ref.current;
    if(!a||!playing||started.current) return;
    started.current=true; a.volume=0;
    const p=a.play(); if(p) p.catch(()=>{});
    let v=0;
    const t=setInterval(()=>{ v=Math.min(v+.025,.42); a.volume=v; if(v>=.42) clearInterval(t); },200);
    return ()=>clearInterval(t);
  },[playing]);
  useEffect(()=>{ if(ref.current) ref.current.muted=muted; },[muted]);
  return <audio ref={ref} loop preload="auto" playsInline style={{position:"absolute",width:1,height:1,opacity:0}}><source src="/music.m4a" type="audio/mp4"/></audio>;
}

// ─── SLIDE WRAPPER ────────────────────────────────────────────
const EASE=[0.4,0,0.2,1];
function Slide({index,active,children,style={},scrollable=false}){
  const offset=index-active;
  const visible=Math.abs(offset)<=1;
  return (
    <motion.div
      aria-hidden={offset!==0}
      style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:scrollable?"flex-start":"center",overflow:"hidden",pointerEvents:offset===0?"auto":"none",willChange:"transform,opacity",...style}}
      initial={false}
      animate={{y:offset===0?"0%":offset<0?"-100%":"100%",opacity:offset===0?1:0}}
      transition={{duration:.72,ease:EASE}}
    >
      {visible&&children}
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// 0 — SOBRE
// ═══════════════════════════════════════════════════════════════
function EnvelopeSlide({index,active,onOpen,setMusicOn}){
  const [phase,setPhase]=useState("idle");
  function tap(){
    if(phase!=="idle") return;
    setMusicOn(true); setPhase("zoom");
    setTimeout(()=>setPhase("black"),700);
    setTimeout(()=>{ setPhase("done"); onOpen(); },1500);
  }
  const wa=phase==="zoom"?{scale:2.8,opacity:1}:phase==="black"?{scale:3.2,opacity:0}:{scale:1,opacity:1};
  return (
    <Slide index={index} active={active} style={{background:"#000"}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 30%,#1e0e04,#0b0503 60%,#000)"}}/>
      {Array.from({length:55}).map((_,i)=>(
        <motion.div key={i} style={{position:"absolute",left:`${(i*16.7)%100}%`,top:`${(i*18.3)%100}%`,width:1+(i%2),height:1+(i%2),borderRadius:"50%",background:"rgba(255,240,180,.85)"}}
          animate={{opacity:[.07,.88,.07]}} transition={{duration:2.5+(i%4),delay:(i%7)*.45,repeat:Infinity}}/>
      ))}
      <Particles/>
      <AnimatePresence>
        {(phase==="black"||phase==="done")&&(
          <motion.div key="bo" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.6}}
            style={{position:"absolute",inset:0,background:"#000",zIndex:50}}/>
        )}
      </AnimatePresence>
      <motion.div animate={wa} transition={{duration:phase==="zoom"?.75:.35,ease:[.25,.46,.45,.94]}}
        style={{position:"relative",zIndex:10,display:"flex",flexDirection:"column",alignItems:"center",width:"100%",padding:"60px 24px 40px"}}>
        <motion.p animate={{opacity:[.3,.9,.3]}} transition={{duration:3,repeat:Infinity}} className="tag" style={{marginBottom:34}}>
          Invitación de boda
        </motion.p>
        {/* SOBRE SVG */}
        <div style={{width:300,height:210,position:"relative"}}>
          <motion.div animate={phase==="idle"?{opacity:[.3,.6,.3]}:{opacity:0}} transition={{duration:2.5,repeat:phase==="idle"?Infinity:0}}
            style={{position:"absolute",bottom:-14,left:24,right:24,height:22,borderRadius:"50%",background:"rgba(185,147,86,.5)",filter:"blur(14px)",zIndex:0}}/>
          <svg viewBox="0 0 300 210" width="300" height="210" xmlns="http://www.w3.org/2000/svg" onClick={tap}
            style={{cursor:phase==="idle"?"pointer":"default",display:"block",position:"relative",zIndex:1}}>
            <defs>
              <linearGradient id="pb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f2e0b8"/><stop offset="40%" stopColor="#e6cf96"/><stop offset="70%" stopColor="#d9bc7e"/><stop offset="100%" stopColor="#c8a458"/></linearGradient>
              <linearGradient id="ft" x1="0%" y1="0%" x2="50%" y2="100%"><stop offset="0%" stopColor="#eeddb0"/><stop offset="100%" stopColor="#c9a252"/></linearGradient>
              <linearGradient id="fl" x1="100%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#d4b06e"/><stop offset="100%" stopColor="#b8924a"/></linearGradient>
              <linearGradient id="fr" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#d4b06e"/><stop offset="100%" stopColor="#b8924a"/></linearGradient>
              <linearGradient id="fb" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#c8a458"/><stop offset="100%" stopColor="#b0883c"/></linearGradient>
              <radialGradient id="lc" cx="50%" cy="38%" r="55%"><stop offset="0%" stopColor="#d45050"/><stop offset="45%" stopColor="#a82020"/><stop offset="100%" stopColor="#6e0e0e"/></radialGradient>
              <radialGradient id="ls" cx="38%" cy="28%" r="45%"><stop offset="0%" stopColor="rgba(255,180,180,.55)"/><stop offset="100%" stopColor="rgba(255,180,180,0)"/></radialGradient>
              <filter id="es" x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(80,40,0,.35)"/></filter>
              <filter id="pn"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feBlend in="SourceGraphic" mode="multiply" result="b"/><feComposite in="b" in2="SourceGraphic" operator="in"/></filter>
              <clipPath id="ec"><rect width="300" height="210" rx="8"/></clipPath>
            </defs>
            <g clipPath="url(#ec)" filter="url(#es)">
              <rect width="300" height="210" rx="8" fill="url(#pb)"/>
              <rect width="300" height="210" rx="8" fill="rgba(139,90,20,.07)" filter="url(#pn)"/>
              <polygon points="0,210 150,118 300,210" fill="url(#fb)" opacity=".9"/>
              <polygon points="0,0 0,210 150,118" fill="url(#fl)" opacity=".85"/>
              <polygon points="300,0 300,210 150,118" fill="url(#fr)" opacity=".85"/>
              <line x1="0" y1="0" x2="150" y2="118" stroke="rgba(120,70,10,.18)" strokeWidth="1"/>
              <line x1="300" y1="0" x2="150" y2="118" stroke="rgba(120,70,10,.18)" strokeWidth="1"/>
              <line x1="0" y1="210" x2="150" y2="118" stroke="rgba(120,70,10,.22)" strokeWidth="1"/>
              <line x1="300" y1="210" x2="150" y2="118" stroke="rgba(120,70,10,.22)" strokeWidth="1"/>
              <motion.polygon points="0,0 300,0 150,112" fill="url(#ft)"
                style={{transformOrigin:"150px 0px",transformBox:"fill-box"}}
                animate={phase==="zoom"||phase==="black"?{rotateX:-175}:{rotateX:0}}
                transition={{duration:.75,delay:.05,ease:[.16,1,.3,1]}}/>
              <rect width="300" height="210" rx="8" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1"/>
              <ellipse cx="40" cy="180" rx="18" ry="8" fill="rgba(120,70,0,.07)" transform="rotate(-15,40,180)"/>
              <ellipse cx="260" cy="30" rx="14" ry="6" fill="rgba(120,70,0,.06)" transform="rotate(10,260,30)"/>
              {/* Sello lacre rojo */}
              <circle cx="150" cy="115" r="34" fill="url(#lc)"/>
              <circle cx="150" cy="115" r="34" fill="none" stroke="rgba(200,150,50,.6)" strokeWidth="2"/>
              <circle cx="150" cy="115" r="34" fill="url(#ls)"/>
              <circle cx="150" cy="115" r="26" fill="none" stroke="rgba(255,200,200,.25)" strokeWidth="1.5"/>
              {Array.from({length:12}).map((_,i)=>{
                const a=(i/12)*Math.PI*2;
                return <line key={i} x1={150+Math.cos(a)*20} y1={115+Math.sin(a)*20} x2={150+Math.cos(a)*26} y2={115+Math.sin(a)*26} stroke="rgba(255,200,200,.22)" strokeWidth="1"/>;
              })}
              <text x="150" y="115" textAnchor="middle" dominantBaseline="central" fontFamily="'Bodoni Moda',serif" fontSize="16" fontWeight="600" fill="rgba(255,230,230,.95)" letterSpacing="1">S&A</text>
            </g>
          </svg>
        </div>
        <motion.p animate={{opacity:[.25,.85,.25]}} transition={{duration:2.8,repeat:Infinity}}
          style={{marginTop:22,fontSize:11,letterSpacing:".35em",textTransform:"uppercase",color:"rgba(185,147,86,.7)"}}>
          {phase==="idle"?"Pulsa el sello para abrir":"Abriendo…"}
        </motion.p>
        <ChevronDown size={18} color="rgba(255,255,255,.18)" style={{marginTop:38}}/>
      </motion.div>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 1 — HERO (sin cuenta atrás)
// ═══════════════════════════════════════════════════════════════
function HeroSlide({index,active}){
  return (
    <Slide index={index} active={active} style={{background:"#0d0a07"}}>
      <motion.img src="/imagen-1.jpeg"
        onError={e=>{e.currentTarget.src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80"}}
        initial={{scale:1.12}} animate={{scale:active===index?1.03:1.12}} transition={{duration:7,ease:"easeOut"}}
        style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.85) 0%,rgba(0,0,0,.3) 55%,rgba(0,0,0,.18) 100%)"}}/>
      <motion.div initial={{opacity:0,y:40}} animate={{opacity:active===index?1:0,y:active===index?0:40}} transition={{duration:1,delay:.3}}
        style={{position:"relative",zIndex:10,width:"100%",padding:"0 24px 70px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",marginTop:"auto"}}>
        <p className="tag" style={{marginBottom:14}}>13 · 03 · 2027 · Fuerteventura</p>
        <h1 className="lx" style={{fontSize:"clamp(3.2rem,13vw,5.5rem)",color:"#fff",lineHeight:.92,marginBottom:14}}>
          Sehrish<br/><span style={{color:"#e5c56d"}}>&</span><br/>Alejandro
        </h1>
        <p className="sc" style={{fontSize:"clamp(1.8rem,6vw,2.6rem)",color:"#e5c56d",marginBottom:14}}>
          Donde el mar y el destino nos unieron
        </p>
        <div className="divider" style={{width:110,margin:"4px auto 14px"}}/>
        <p style={{color:"rgba(255,255,255,.7)",fontSize:15,lineHeight:1.65,maxWidth:340}}>
          Nos casamos y queremos que formes parte de este día que guardaremos para siempre.
        </p>
      </motion.div>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 2 — PEQUEÑOS INSTANTES (galería con texto por foto)
// ═══════════════════════════════════════════════════════════════
function GallerySlide({index,active}){
  const [main,setMain]=useState(0);
  // Auto-avance solo cuando este slide está activo
  useEffect(()=>{
    if(active!==index) return;
    const t=setInterval(()=>setMain(v=>(v+1)%coupleSlides.length),4500);
    return ()=>clearInterval(t);
  },[active,index]);

  const current=coupleSlides[main];
  return (
    <Slide index={index} active={active} style={{background:"#090604"}}>
      {/* Imagen de fondo con crossfade */}
      <div style={{position:"absolute",inset:0}}>
        <AnimatePresence mode="wait">
          <motion.img key={main} src={current.src}
            onError={e=>{e.currentTarget.style.display="none"}}
            initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:1.02}} exit={{opacity:0,scale:1}}
            transition={{duration:1.3}}
            style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
        </AnimatePresence>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.25) 55%,rgba(0,0,0,.35) 100%)"}}/>
      </div>

      {/* Contenido */}
      <motion.div initial={{opacity:0,y:28}} animate={{opacity:active===index?1:0,y:active===index?0:28}} transition={{duration:.9,delay:.2}}
        style={{position:"relative",zIndex:10,width:"100%",padding:"0 24px 60px",marginTop:"auto"}}>

        <p className="tag" style={{marginBottom:10}}>Pequeños instantes</p>

        {/* Texto de la foto — cambia con fade */}
        <AnimatePresence mode="wait">
          <motion.div key={main} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.6}}>
            <p className="sc" style={{fontSize:"clamp(1.6rem,6vw,2.2rem)",color:"#e5c56d",lineHeight:1.3,marginBottom:10,maxWidth:340}}>
              {current.caption}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="divider" style={{marginBottom:16}}/>

        {/* Thumbnails */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
          {coupleSlides.map((s,i)=>(
            <button key={i} onClick={()=>setMain(i)}
              style={{height:46,borderRadius:10,overflow:"hidden",border:`2px solid ${i===main?"#e5c56d":"rgba(255,255,255,.15)"}`,cursor:"pointer",transition:"border-color .3s",padding:0,background:"rgba(0,0,0,.3)"}}>
              <img src={s.src} onError={e=>{e.currentTarget.style.display="none"}} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
            </button>
          ))}
        </div>

        {/* Contador */}
        <p style={{textAlign:"center",marginTop:10,fontSize:11,color:"rgba(255,255,255,.3)",letterSpacing:".2em"}}>
          {main+1} / {coupleSlides.length}
        </p>
      </motion.div>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 3 — FUERTEVENTURA (mapa con X, puntos interactivos)
// ═══════════════════════════════════════════════════════════════
function IslandSlide({index,active}){
  const [mapOpen,setMapOpen]=useState(false);
  const [selected,setSelected]=useState(null);
  const mapRef=useRef(null), mapInst=useRef(null);

  const openMap=()=>{ setMapOpen(true); setTimeout(initMap,220); };
  const closeMap=()=>{ setMapOpen(false); if(mapInst.current){mapInst.current.remove();mapInst.current=null;} };

  function initMap(){
    if(mapInst.current||!mapRef.current) return;
    if(!document.getElementById("lf-css")){
      const lk=document.createElement("link"); lk.id="lf-css"; lk.rel="stylesheet";
      lk.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(lk);
    }
    const load=()=>{
      const L=window.L; if(!L||!mapRef.current) return;
      const map=L.map(mapRef.current).setView([28.46,-13.86],10);
      mapInst.current=map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OSM"}).addTo(map);
      const wI=L.divIcon({html:`<div style="background:#b58b43;border:3px solid #fff;border-radius:50% 50% 50% 0;width:28px;height:28px;transform:rotate(-45deg);box-shadow:0 2px 10px rgba(185,147,86,.9)"><div style="transform:rotate(45deg);text-align:center;line-height:24px;font-size:12px">💍</div></div>`,iconSize:[28,28],iconAnchor:[14,28],popupAnchor:[0,-32]});
      const pI=L.divIcon({html:`<div style="background:#c0392b;border:2px solid #fff;border-radius:50%;width:15px;height:15px;box-shadow:0 2px 6px rgba(0,0,0,.5)"></div>`,iconSize:[15,15],iconAnchor:[7,7]});
      const coords=[
        [28.7287,-13.8676,"💍 Secrets Bahía Real","Hotel · 13 Marzo 2027",wI,"https://www.hyattinclusivecollection.com/en/resorts-hotels/secrets/spain/bahia-real-resort-spa/"],
        [28.7203,-13.8649,"🏖 Dunas de Corralejo","Parque Natural",pI,"https://www.visitfuerteventura.com/espacios-naturales/fuerteventura/parque-natural-dunas-de-corralejo/"],
        [28.7608,-13.8228,"🏝 Isla de Lobos","Reserva natural · Ferry 15 min",pI,"https://www.visitfuerteventura.com/senderismo/fuerteventura/islote-de-lobos/"],
        [28.6968,-13.8626,"🌊 Grandes Playas","Mejores playas del norte",pI,"https://www.visitfuerteventura.com/playas/fuerteventura/grandes-playas-de-corralejo/"],
        [28.4241,-14.0539,"🏰 Betancuria","Capital histórica",pI,"https://www.visitfuerteventura.com/lugares-con-encanto/fuerteventura/villa-de-betancuria/"],
        [28.6673,-14.1647,"🌅 El Cotillo","Lagunas turquesa",pI,"https://www.visitfuerteventura.com/surf/fuerteventura/el-cotillo/"],
        [28.4072,-13.9946,"🗻 Morro Velosa","Mirador panorámico",pI,"https://www.visitfuerteventura.com/miradores/fuerteventura/mirador-de-morro-velosa/"],
        [28.4985,-13.8614,"✈️ Aeropuerto FUE","~40 min del hotel",pI,"https://www.google.com/maps/search/?api=1&query=Aeropuerto+Fuerteventura"],
      ];
      coords.forEach(([lat,lng,name,desc,icon,url])=>{
        const marker=L.marker([lat,lng],{icon}).addTo(map);
        marker.bindPopup(`<div style="font-family:Inter,sans-serif"><strong style="font-size:13px">${name}</strong><br/><span style="color:#666;font-size:11px">${desc}</span><br/><a href="${url}" target="_blank" rel="noreferrer" style="color:#b58b43;font-size:11px;margin-top:4px;display:inline-block">Ver más →</a></div>`,{maxWidth:220});
      });
    };
    if(window.L){load();return;}
    const s=document.createElement("script"); s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    s.onload=load; document.head.appendChild(s);
  }

  return (
    <Slide index={index} active={active} scrollable style={{background:"#080604"}}>
      <Particles/>
      <div data-internal-scroll="true"
        style={{width:"100%",height:"100%",overflowY:"auto",overscrollBehavior:"contain",WebkitOverflowScrolling:"touch",paddingTop:72,paddingBottom:90}}>
        <div style={{maxWidth:500,margin:"0 auto",padding:"0 20px"}}>
          <p className="tag" style={{textAlign:"center",marginBottom:10}}>La isla os espera</p>
          <h2 className="lx" style={{fontSize:"clamp(2.4rem,9vw,3.4rem)",color:"#fff",textAlign:"center",marginBottom:12,lineHeight:1}}>
            Fuerteventura
          </h2>
          <p style={{color:"rgba(255,255,255,.52)",fontSize:14,lineHeight:1.7,textAlign:"center",marginBottom:22}}>
            Aprovechar el viaje merece la pena. Dunas de arena blanca, lagunas turquesa, volcanes y pueblos con siglos de historia.
          </p>

          <button onClick={openMap} className="btn-gold" style={{marginBottom:24}}>
            <MapPin size={18}/> Ver mapa interactivo de la isla
          </button>

          {/* Puntos de interés interactivos */}
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {interestPoints.map((p,i)=>(
              <motion.div key={p.name}
                initial={{opacity:0,x:-14}} animate={{opacity:active===index?1:0,x:active===index?0:-14}} transition={{delay:.1+i*.07,duration:.55}}
                className="glass"
                style={{padding:"13px 16px",cursor:"pointer",transition:"background .2s"}}
                onClick={()=>setSelected(selected?.name===p.name?null:p)}
              >
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <span style={{fontSize:22,flexShrink:0}}>{p.e}</span>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <p className="sr" style={{color:"#fff",fontSize:16}}>{p.name}</p>
                      <span style={{fontSize:10,letterSpacing:".15em",textTransform:"uppercase",color:"rgba(185,147,86,.7)",marginLeft:8,flexShrink:0}}>{p.type}</span>
                    </div>
                  </div>
                </div>

                {/* Expand al pulsar */}
                <AnimatePresence>
                  {selected?.name===p.name&&(
                    <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}}
                      style={{overflow:"hidden"}}>
                      <div style={{paddingTop:10,paddingLeft:34}}>
                        <p style={{color:"rgba(255,255,255,.55)",fontSize:13,lineHeight:1.6,marginBottom:10}}>{p.desc}</p>
                        <a href={p.url} target="_blank" rel="noreferrer"
                          style={{display:"inline-flex",alignItems:"center",gap:6,color:"#e5c56d",fontSize:13,textDecoration:"none",borderBottom:"1px solid rgba(229,197,109,.3)",paddingBottom:2}}>
                          Más información <ExternalLink size={12}/>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal mapa con X para cerrar */}
      <AnimatePresence>
        {mapOpen&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            style={{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.95)",backdropFilter:"blur(8px)",display:"flex",flexDirection:"column"}}>
            {/* Cabecera con X */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"56px 18px 14px",background:"rgba(10,7,4,.97)",borderBottom:"1px solid rgba(185,147,86,.22)",flexShrink:0}}>
              <div>
                <p className="sr" style={{color:"#fff",fontSize:18}}>Fuerteventura · Puntos de interés</p>
                <p style={{fontSize:11,color:"rgba(255,255,255,.38)",marginTop:2}}>Pulsa en cada marcador para más información</p>
              </div>
              <button onClick={closeMap}
                style={{background:"rgba(255,255,255,.12)",border:"1px solid rgba(255,255,255,.2)",borderRadius:"50%",width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                <X size={18} color="#fff"/>
              </button>
            </div>
            <div ref={mapRef} style={{flex:1}}/>
          </motion.div>
        )}
      </AnimatePresence>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 4 — SECRETS BAHÍA REAL (fotos reales + info rotante)
// ═══════════════════════════════════════════════════════════════
function VenueSlide({index,active}){
  const [idx,setIdx]=useState(0);
  const current=hotelSlides[idx];

  useEffect(()=>{
    if(active!==index) return;
    const t=setInterval(()=>setIdx(v=>(v+1)%hotelSlides.length),5000);
    return ()=>clearInterval(t);
  },[active,index]);

  return (
    <Slide index={index} active={active} style={{background:"#0a0806"}}>
      {/* Foto con crossfade */}
      <div style={{position:"absolute",inset:0}}>
        <AnimatePresence mode="wait">
          <motion.img key={idx} src={current.src}
            onError={e=>{e.currentTarget.style.opacity=".3"}}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            transition={{duration:1.4}}
            style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
        </AnimatePresence>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.5) 50%,rgba(0,0,0,.15) 100%)"}}/>
      </div>

      {/* Logo hotel */}
      <div style={{position:"absolute",top:70,left:"50%",transform:"translateX(-50%)",zIndex:20,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <img src="/hotel_logo.jpg" alt="Secrets Bahía Real"
          style={{height:75,objectFit:"contain",opacity:.9}}
          onError={e=>{e.currentTarget.style.display="none"}}/>
      </div>

      {/* Contenido bottom */}
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:active===index?1:0,y:active===index?0:30}} transition={{duration:.9,delay:.25}}
        style={{position:"relative",zIndex:10,width:"100%",padding:"0 24px 56px",marginTop:"auto",color:"#fff"}}>

        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}>
          <MapPin size={13} color="rgba(229,197,109,.85)"/>
          <span className="tag">Corralejo · Fuerteventura</span>
        </div>
        <h2 className="lx" style={{fontSize:"clamp(2.4rem,9vw,3.6rem)",lineHeight:.92,marginBottom:6}}>
          Secrets Bahía Real
        </h2>
        <p className="sr" style={{fontSize:17,color:"rgba(229,197,109,.8)",marginBottom:12}}>Resort & Spa · Adults Only</p>
        <div className="divider" style={{marginBottom:12}}/>

        {/* Info de la foto — cambia con fade */}
        <AnimatePresence mode="wait">
          <motion.p key={idx} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.5}}
            style={{color:"rgba(255,255,255,.68)",fontSize:14,lineHeight:1.65,marginBottom:14,minHeight:42}}>
            {current.info}
          </motion.p>
        </AnimatePresence>

        <p style={{color:"rgba(229,197,109,.95)",fontSize:15,fontWeight:500,marginBottom:10}}>
          13 de marzo de 2027 · 14:00 h
        </p>

        {/* Features */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 16px",marginBottom:18}}>
          {["7 restaurantes gourmet","Spa & Wellness","Playa & piscinas privadas","All-Inclusive Luxury®"].map(f=>(
            <div key={f} style={{display:"flex",alignItems:"center",gap:6,color:"rgba(185,147,86,.7)",fontSize:12}}>
              <span style={{color:"#b58b43",fontSize:10}}>✦</span>{f}
            </div>
          ))}
        </div>

        {/* Dots navegación fotos */}
        <div style={{display:"flex",gap:5,justifyContent:"center",flexWrap:"wrap",maxWidth:260,margin:"0 auto"}}>
          {hotelSlides.map((_,i)=>(
            <button key={i} onClick={()=>setIdx(i)}
              style={{width:i===idx?18:6,height:6,borderRadius:3,background:i===idx?"#e5c56d":"rgba(255,255,255,.28)",border:"none",cursor:"pointer",transition:"all .35s",padding:0,flexShrink:0}}/>
          ))}
        </div>
      </motion.div>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 5 — RITMO DE LA CELEBRACIÓN
// ═══════════════════════════════════════════════════════════════
function DetailsSlide({index,active}){
  const cards=[
    {e:"✨",t:"Dress code",         d:"Elegante. Brilla todo lo que quieras, pero sin eclipsar a los novios… demasiado.",c:"#b58b43"},
    {e:"🎶",t:"Actitud",            d:"Muchas ganas de bailar, reír y crear recuerdos que duren toda la vida.",           c:"#8b6fa8"},
    {e:"💛",t:"Detalles especiales",d:"Habrá sorpresas, momentos mágicos y alguna que otra lágrima de emoción.",           c:"#c06048"},
  ];
  return (
    <Slide index={index} active={active} scrollable style={{background:"#0c0905"}}>
      <Particles/>
      <div data-internal-scroll="true"
        style={{position:"relative",zIndex:10,width:"100%",height:"100%",overflowY:"auto",overscrollBehavior:"contain",WebkitOverflowScrolling:"touch",paddingTop:72,paddingBottom:90}}>
        <div style={{maxWidth:500,margin:"0 auto",padding:"0 20px"}}>
          <p className="tag" style={{textAlign:"center",marginBottom:10}}>El gran día</p>
          <motion.h2 className="lx"
            initial={{y:20,opacity:0}} animate={{opacity:active===index?1:0,y:active===index?0:20}} transition={{duration:.85}}
            style={{fontSize:"clamp(2.2rem,8vw,3.2rem)",color:"#fff",textAlign:"center",marginBottom:22,lineHeight:1}}>
            Ritmo de la celebración
          </motion.h2>
          {/* Timeline */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:14}}>
            {timeline.slice(0,3).map(({time,title,icon:Icon},i)=>(
              <motion.div key={title} initial={{opacity:0,y:16}} animate={{opacity:active===index?1:0,y:active===index?0:16}} transition={{delay:.1+i*.07,duration:.6}}
                className="glass" style={{padding:"14px 10px",textAlign:"center"}}>
                <Icon size={17} color="#e5c56d" style={{margin:"0 auto 7px",display:"block"}}/>
                <div className="lx" style={{fontSize:20,color:"#fff"}}>{time}</div>
                <div style={{fontSize:9,letterSpacing:".16em",textTransform:"uppercase",color:"rgba(255,255,255,.48)",marginTop:3}}>{title}</div>
              </motion.div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:20}}>
            {timeline.slice(3).map(({time,title,icon:Icon,note},i)=>(
              <motion.div key={title} initial={{opacity:0,y:16}} animate={{opacity:active===index?1:0,y:active===index?0:16}} transition={{delay:.31+i*.07,duration:.6}}
                className="glass" style={{padding:"14px 10px",textAlign:"center"}}>
                <Icon size={17} color="#e5c56d" style={{margin:"0 auto 7px",display:"block"}}/>
                <div className="lx" style={{fontSize:20,color:"#fff"}}>{time}</div>
                <div style={{fontSize:9,letterSpacing:".16em",textTransform:"uppercase",color:"rgba(255,255,255,.48)",marginTop:3}}>{title}</div>
                {note&&<div style={{fontSize:10,color:"rgba(255,255,255,.35)",marginTop:3,fontStyle:"italic"}}>{note}</div>}
              </motion.div>
            ))}
          </div>
          {/* Cards */}
          <div style={{display:"flex",flexDirection:"column",gap:11}}>
            {cards.map(({e,t,d,c},i)=>(
              <motion.div key={t} initial={{opacity:0,x:-18}} animate={{opacity:active===index?1:0,x:active===index?0:-18}} transition={{delay:.4+i*.09,duration:.6}}
                className="glass" style={{padding:"16px 18px",display:"flex",gap:13,alignItems:"flex-start",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(to right,${c},transparent)`,borderRadius:"22px 22px 0 0"}}/>
                <span style={{fontSize:22,flexShrink:0}}>{e}</span>
                <div>
                  <p className="sr" style={{color:"#fff",fontSize:18,marginBottom:3}}>{t}</p>
                  <p style={{color:"rgba(255,255,255,.54)",fontSize:13,lineHeight:1.6}}>{d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}

// ═══════════════════════════════════════════════════════════════
// 6 — CONFIRMA TU ASISTENCIA (con trona en niños)
// ═══════════════════════════════════════════════════════════════
function RSVPSlide({index,active,onShowAccommodation}){
  const [step,setStep]           =useState(0);
  const [attend,setAttend]       =useState("");
  const [companions,setCompanions]=useState(0);
  const [kids,setKids]           =useState(0);
  const [hotelStay,setHotelStay] =useState("");
  const [status,setStatus]       =useState("");
  const scrollRef=useRef(null);

  // Estado centralizado — los datos sobreviven al cambiar de paso
  const [form,setForm]=useState({nombre:"",telefono:"",email:"",banquete:"",transporte:"",deseos:""});
  const [compNames,setCompNames]=useState({});  // acompanante_1, acompanante_2...
  const [kidData,setKidData]    =useState({});  // nino_nombre_1, nino_edad_1, nino_trona_1...

  const setField=(k,v)=>setForm(f=>({...f,[k]:v}));

  const [guestName]=useState(()=>{
    try{return new URLSearchParams(window.location.search).get("invitado")||"";}catch{return "";}
  });

  // Inicializar nombre desde URL
  useEffect(()=>{ if(guestName) setForm(f=>({...f,nombre:guestName})); },[guestName]);

  const onFocus=useCallback((e)=>{ setTimeout(()=>e.target.scrollIntoView({behavior:"smooth",block:"center"}),350); },[]);

  const goStep=(n)=>{
    setStep(n);
    setTimeout(()=>{ if(scrollRef.current) scrollRef.current.scrollTo({top:0,behavior:"smooth"}); },50);
  };

  useEffect(()=>{ if(hotelStay==="Otro hotel") onShowAccommodation(true); },[hotelStay]);

  // Construye FormData desde estado (no desde el DOM) para que los datos
  // de pasos anteriores no se pierdan al ser desmontados por React
  async function handleSubmit(e){
    e.preventDefault(); setStatus("sending");
    const fd=new FormData();
    Object.entries(form).forEach(([k,v])=>fd.append(k,v));
    fd.append("asistencia",attend);
    fd.append("numeroAcompanantes",String(companions));
    fd.append("numeroNinos",String(kids));
    fd.append("alojamientoHotel",hotelStay);
    for(let i=1;i<=companions;i++) fd.append(`acompanante_${i}`,compNames[`acompanante_${i}`]||"");
    for(let i=1;i<=kids;i++){
      fd.append(`nino_nombre_${i}`,kidData[`nino_nombre_${i}`]||"");
      fd.append(`nino_edad_${i}`,  kidData[`nino_edad_${i}`]||"");
      fd.append(`nino_trona_${i}`, kidData[`nino_trona_${i}`]||"No indicado");
    }
    fd.append("fechaEnvio",new Date().toISOString());
    try{ await fetch(APPS_SCRIPT_URL,{method:"POST",mode:"no-cors",body:fd}); setStatus("ok"); }
    catch{ setStatus("error"); }
  }

  const lbl=(text)=>(
    <span style={{fontSize:11,letterSpacing:".2em",textTransform:"uppercase",color:"rgba(255,255,255,.4)",display:"block",marginBottom:7}}>{text}</span>
  );

  return (
    <Slide index={index} active={active} scrollable style={{background:"linear-gradient(160deg,#0e0905,#180e04)"}}>
      <div ref={scrollRef} data-internal-scroll="true"
        style={{width:"100%",height:"100%",overflowY:"auto",overscrollBehavior:"contain",WebkitOverflowScrolling:"touch",paddingTop:72,paddingBottom:110}}>
        <div style={{maxWidth:500,margin:"0 auto",padding:"0 20px"}}>
          <p className="tag" style={{textAlign:"center",marginBottom:8}}>RSVP</p>
          <h2 className="lx" style={{fontSize:"clamp(2rem,8vw,2.8rem)",color:"#fff",textAlign:"center",marginBottom:6,lineHeight:1}}>
            Confirma tu asistencia
          </h2>
          {guestName&&(
            <p style={{textAlign:"center",color:"rgba(255,255,255,.42)",fontSize:14,marginBottom:18}}>
              Querido/a <span style={{color:"#e5c56d"}}>{guestName}</span>
            </p>
          )}
          <div className="glass" style={{padding:"22px 18px"}}>
            {/* Dots */}
            <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:20}}>
              {[0,1,2,3,4].map(i=>(
                <div key={i} className={`dot${step===i?" on":""}`} style={{width:step===i?26:7}}/>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {status==="ok"?(
                <motion.div key="done" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}}
                  style={{textAlign:"center",padding:"28px 0"}}>
                  <motion.div animate={{scale:[1,1.25,1]}} transition={{repeat:2,duration:.5}}>
                    <Heart size={50} color="#b58b43" style={{margin:"0 auto 14px",display:"block"}}/>
                  </motion.div>
                  <p className="sr" style={{color:"#fff",fontSize:26,marginBottom:8}}>¡Gracias!</p>
                  <p style={{color:"rgba(255,255,255,.5)",fontSize:14,lineHeight:1.6}}>
                    Hemos recibido tu confirmación. ¡Nos vemos en Fuerteventura!
                  </p>
                </motion.div>
              ):(
                <motion.form key="form" onSubmit={handleSubmit}
                  initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-18}} transition={{duration:.3}}
                  style={{display:"flex",flexDirection:"column",gap:13}}>

                  {/* PASO 0 — Datos + asistencia */}
                  {step===0&&(
                    <motion.div key="s0" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:.28}}
                      style={{display:"flex",flexDirection:"column",gap:12}}>
                      {lbl("Nombre y apellidos")}
                      <input required placeholder="Tu nombre completo" className="inp" value={form.nombre} onChange={e=>setField("nombre",e.target.value)} onFocus={onFocus}/>
                      {lbl("Teléfono")}
                      <input placeholder="Teléfono de contacto" className="inp" type="tel" value={form.telefono} onChange={e=>setField("telefono",e.target.value)} onFocus={onFocus}/>
                      {lbl("Email")}
                      <input placeholder="correo@email.com" className="inp" type="email" value={form.email} onChange={e=>setField("email",e.target.value)} onFocus={onFocus}/>
                      {lbl("¿Asistirás a la boda?")}
                      <select name="asistencia" value={attend} onChange={e=>setAttend(e.target.value)} className="inp">
                        <option value="">Seleccionar</option>
                        <option value="Sí">Sí, allí estaré</option>
                        <option value="No">No podré asistir</option>
                      </select>
                      <WizardNav onNext={()=>attend==="No"?goStep(4):goStep(1)} nextDisabled={!form.nombre.trim()||!form.telefono.trim()||!form.email.trim()||!attend}/>
                    </motion.div>
                  )}

                  {/* PASO 1 — Acompañantes */}
                  {step===1&&(
                    <motion.div key="s1" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:.28}}
                      style={{display:"flex",flexDirection:"column",gap:12}}>
                      {lbl("¿Cuántos acompañantes traes?")}
                      <select name="numeroAcompanantes" value={companions} onChange={e=>setCompanions(Number(e.target.value))} className="inp">
                        <option value={0}>Sin acompañantes</option>
                        {[1,2,3,4,5].map(n=><option key={n} value={n}>{n} acompañante{n>1?"s":""}</option>)}
                      </select>
                      <AnimatePresence>
                        {companions>0&&(
                          <motion.div key="comps" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}
                            style={{display:"flex",flexDirection:"column",gap:10,overflow:"hidden"}}>
                            {lbl("Nombres de los acompañantes")}
                            {Array.from({length:companions}).map((_,i)=>(
                              <motion.input key={i} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:i*.06}}
                                placeholder={`Acompañante ${i+1} — Nombre completo`} className="inp"
                                value={compNames[`acompanante_${i+1}`]||""}
                                onChange={e=>setCompNames(prev=>({...prev,[`acompanante_${i+1}`]:e.target.value}))}
                                onFocus={onFocus}/>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <WizardNav onPrev={()=>goStep(0)} onNext={()=>goStep(2)} nextDisabled={companions>0&&Array.from({length:companions}).some((_,i)=>!(compNames[`acompanante_${i+1}`]||"").trim())}/>
                    </motion.div>
                  )}

                  {/* PASO 2 — Niños (con trona) */}
                  {step===2&&(
                    <motion.div key="s2" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:.28}}
                      style={{display:"flex",flexDirection:"column",gap:12}}>
                      {lbl("¿Vendrán niños?")}
                      <select name="numeroNinos" value={kids} onChange={e=>setKids(Number(e.target.value))} className="inp">
                        <option value={0}>Sin niños</option>
                        {[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n} niño{n>1?"s":""}</option>)}
                      </select>
                      <AnimatePresence>
                        {kids>0&&(
                          <motion.div key="kids" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}
                            style={{display:"flex",flexDirection:"column",gap:12,overflow:"hidden"}}>
                            {lbl("Datos de los niños")}
                            {Array.from({length:kids}).map((_,i)=>(
                              <motion.div key={i} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:i*.06}}
                                style={{display:"flex",flexDirection:"column",gap:8}}>
                                {/* Fila nombre + edad */}
                                <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:8}}>
                                  <input placeholder={`Niño ${i+1} — Nombre`} className="inp"
                                    value={kidData[`nino_nombre_${i+1}`]||""}
                                    onChange={e=>setKidData(prev=>({...prev,[`nino_nombre_${i+1}`]:e.target.value}))}
                                    onFocus={onFocus}/>
                                  <input placeholder="Edad" className="inp"
                                    value={kidData[`nino_edad_${i+1}`]||""}
                                    onChange={e=>setKidData(prev=>({...prev,[`nino_edad_${i+1}`]:e.target.value}))}
                                    onFocus={onFocus}/>
                                </div>
                                {/* Trona */}
                                <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"rgba(255,255,255,.05)",borderRadius:12,border:"1px solid rgba(255,255,255,.08)"}}>
                                  <span style={{fontSize:18}}>🪑</span>
                                  <span style={{color:"rgba(255,255,255,.55)",fontSize:13,flex:1}}>¿Necesita trona?</span>
                                  <div style={{display:"flex",gap:8}}>
                                    {["Sí","No"].map(opt=>(
                                      <label key={opt} style={{display:"flex",alignItems:"center",gap:5,cursor:"pointer"}}>
                                        <input type="radio" value={opt}
                                          checked={kidData[`nino_trona_${i+1}`]===opt}
                                          onChange={()=>setKidData(prev=>({...prev,[`nino_trona_${i+1}`]:opt}))}
                                          style={{accentColor:"#e5c56d",width:16,height:16}}/>
                                        <span style={{color:"rgba(255,255,255,.7)",fontSize:13}}>{opt}</span>
                                      </label>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <WizardNav onPrev={()=>goStep(1)} onNext={()=>goStep(3)} nextDisabled={kids>0&&Array.from({length:kids}).some((_,i)=>!(kidData[`nino_nombre_${i+1}`]||"").trim()||!(kidData[`nino_edad_${i+1}`]||"").trim())}/>
                    </motion.div>
                  )}

                  {/* PASO 3 — Dieta + logística */}
                  {step===3&&(
                    <motion.div key="s3" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:.28}}
                      style={{display:"flex",flexDirection:"column",gap:12}}>
                      {lbl("Intolerancias o alergias alimentarias")}
                      <textarea placeholder="Gluten, lactosa, frutos secos, menú vegano…" className="inp" style={{minHeight:78}}
                        value={form.banquete} onChange={e=>setField("banquete",e.target.value)} onFocus={onFocus}/>
                      {lbl("¿Necesitas transporte al hotel?")}
                      <select className="inp" value={form.transporte} onChange={e=>setField("transporte",e.target.value)}>
                        <option value="">Seleccionar</option>
                        <option>Sí</option><option>No</option><option>No lo sé aún</option>
                      </select>
                      {lbl("¿Dónde te alojarás?")}
                      <select className="inp" value={hotelStay} onChange={e=>setHotelStay(e.target.value)}>
                        <option value="">Seleccionar</option>
                        <option value="En el Secrets">En el Secrets Bahía Real</option>
                        <option value="Otro hotel">Otro hotel cercano</option>
                        <option value="Pendiente">Pendiente de decidir</option>
                      </select>
                      {lbl("¿Qué no quieres que falte en la celebración?")}
                      <textarea placeholder="Una canción, una tradición, un momento especial… cuéntanos lo que sea importante para ti." className="inp" style={{minHeight:78}}
                        value={form.deseos} onChange={e=>setField("deseos",e.target.value)} onFocus={onFocus}/>
                      <WizardNav onPrev={()=>goStep(2)} onNext={()=>goStep(4)} nextDisabled={!form.transporte||!hotelStay}/>
                    </motion.div>
                  )}

                  {/* PASO 4 — Confirmar */}
                  {step===4&&(
                    <motion.div key="s4" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:.28}}
                      style={{display:"flex",flexDirection:"column",gap:16,textAlign:"center"}}>
                      <p style={{color:"rgba(255,255,255,.58)",fontSize:14,lineHeight:1.7}}>
                        {attend==="No"
                          ?"Gracias por avisarnos. Os tendremos muy presentes en este día tan especial. 💛"
                          :"Gracias por ayudarnos a organizar el día perfecto. Solo queda enviar la confirmación."}
                      </p>
                      <button type="submit" disabled={status==="sending"} className="btn-gold">
                        {status==="sending"?(
                          <span style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
                            <motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:.9,ease:"linear"}}
                              style={{display:"inline-block",width:16,height:16,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",borderRadius:"50%"}}/>
                            Enviando…
                          </span>
                        ):<><Send size={16}/> Enviar confirmación</>}
                      </button>
                      {status==="error"&&<p style={{color:"#f87171",fontSize:13}}>Error al enviar. Inténtalo de nuevo.</p>}
                      <button type="button" onClick={()=>goStep(attend==="No"?0:3)}
                        style={{background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,.32)",fontSize:13,textDecoration:"underline"}}>
                        ← Volver
                      </button>
                    </motion.div>
                  )}

                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Slide>
  );
}

function WizardNav({onPrev,onNext,nextDisabled}){
  return (
    <div style={{display:"flex",justifyContent:onPrev?"space-between":"flex-end",gap:10,marginTop:4}}>
      {onPrev&&<button type="button" onClick={onPrev} className="btn-dark" style={{flex:1}}>Atrás</button>}
      {onNext&&<button type="button" onClick={onNext} disabled={nextDisabled} className="btn-gold" style={{flex:1,opacity:nextDisabled ? 0.4 : 1}}>Continuar</button>}
    </div>
  );
}

// Modal hoteles cercanos (usado desde RSVP vía prop)
function NearbyModal({open,onClose}){
  return (
    <AnimatePresence>
      {open&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
          style={{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.9)",backdropFilter:"blur(8px)",overflowY:"auto"}}>
          <div style={{minHeight:"100%",display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"60px 16px 40px"}}>
            <motion.div initial={{y:28,opacity:0}} animate={{y:0,opacity:1}} exit={{y:28,opacity:0}}
              style={{width:"100%",maxWidth:500,background:"#0f0b07",border:"1px solid rgba(185,147,86,.2)",borderRadius:22,overflow:"hidden",position:"relative"}}>
              <button onClick={onClose}
                style={{position:"absolute",top:13,right:13,background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.18)",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:10}}>
                <X size={16} color="#fff"/>
              </button>
              <div style={{padding:"26px 20px 22px"}}>
                <p className="tag" style={{textAlign:"center",marginBottom:8}}>Corralejo</p>
                <h3 className="lx" style={{fontSize:"clamp(1.8rem,7vw,2.4rem)",color:"#fff",textAlign:"center",marginBottom:18,lineHeight:1}}>Alojamientos cercanos</h3>
                <div style={{display:"flex",flexDirection:"column",gap:13}}>
                  {nearbyStays.map(h=>(
                    <div key={h.name} className="glass" style={{display:"flex",gap:13,overflow:"hidden",padding:0}}>
                      <img src={h.img} style={{width:85,height:85,objectFit:"cover",flexShrink:0}}/>
                      <div style={{padding:"11px 11px 11px 0",display:"flex",flexDirection:"column",justifyContent:"center"}}>
                        <p style={{color:"#e5c56d",fontSize:11,marginBottom:3}}>{"★".repeat(h.stars)}</p>
                        <p className="sr" style={{color:"#fff",fontSize:16,lineHeight:1.2}}>{h.name}</p>
                        <p style={{color:"rgba(255,255,255,.38)",fontSize:12,marginTop:3}}>{h.distance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


function Countdown() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const diff = Math.max(0, WEDDING_DATE.getTime() - now.getTime());

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const items = [
    ["Días", days],
    ["Horas", hours],
    ["Min", minutes],
    ["Seg", seconds],
  ];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 8,
      width: "100%"
    }}>
      {items.map(([label, value]) => (
        <div
          key={label}
          style={{
            background: "rgba(255,255,255,.08)",
            border: "1px solid rgba(185,147,86,.28)",
            borderRadius: 14,
            padding: "10px 5px",
            textAlign: "center"
          }}
        >
          <div
            className="lx"
            style={{
              fontSize: 24,
              color: "#fff",
              lineHeight: 1
            }}
          >
            {String(value).padStart(2, "0")}
          </div>
          <div
            style={{
              fontSize: 8,
              letterSpacing: ".25em",
              textTransform: "uppercase",
              color: "rgba(185,147,86,.75)",
              marginTop: 4
            }}
          >
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// 7 — GRACIAS
// ═══════════════════════════════════════════════════════════════
function FarewellSlide({index,active,onExit}){
  return (
    <Slide index={index} active={active} style={{background:"radial-gradient(ellipse at 50% 30%,#1a0d04,#090603 60%,#000)"}}>
      <Particles/>
      <motion.div animate={{opacity:[.1,.35,.1],scale:[1,1.18,1]}} transition={{duration:5,repeat:Infinity}}
        style={{position:"absolute",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(185,147,86,.22),transparent)",filter:"blur(60px)",pointerEvents:"none"}}/>
      <div style={{position:"relative",zIndex:10,textAlign:"center",padding:"0 24px",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <motion.div animate={{scale:[1,1.12,1]}} transition={{duration:3.5,repeat:Infinity}}>
          <Heart size={50} color="#b58b43" style={{marginBottom:20,display:"block"}}/>
        </motion.div>
        <motion.h2 className="lx"
          initial={{y:28,opacity:0}} animate={{opacity:active===index?1:0,y:active===index?0:28}} transition={{duration:1.2}}
          style={{fontSize:"clamp(2.2rem,8vw,3.4rem)",color:"#fff",lineHeight:1.08,marginBottom:14}}>
          Gracias por formar parte de nuestra historia.
        </motion.h2>
        <p className="sc" style={{fontSize:26,color:"#e5c56d",marginBottom:8}}>Nos vemos muy pronto</p>
        <p style={{color:"rgba(255,255,255,.5)",fontSize:15,lineHeight:1.65,marginBottom:18}}>
          En un día que recordaremos para siempre.
        </p>
        <div style={{width:"100%",maxWidth:300,marginBottom:18}}><Countdown/></div>
        <div className="divider" style={{width:110,margin:"2px auto 14px"}}/>
        <p style={{fontSize:10,letterSpacing:".45em",textTransform:"uppercase",color:"rgba(185,147,86,.55)",marginBottom:26}}>Sehrish & Alejandro · 13.03.2027</p>
        <button onClick={onExit} className="btn-outline"><X size={13}/> Cerrar invitación</button>
      </div>
    </Slide>
  );
}

// ─── EXIT SCREEN ──────────────────────────────────────────────
function ExitScreen({onBack}){
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      style={{position:"fixed",inset:0,zIndex:500,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse at center,#130900,#000)",textAlign:"center",padding:32}}>
      <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:180,delay:.2}}>
        <Heart size={56} color="#b58b43" style={{marginBottom:18,display:"block"}}/>
      </motion.div>
      <p className="lx" style={{fontSize:32,color:"#fff",marginBottom:8}}>Hasta pronto</p>
      <p style={{color:"rgba(255,255,255,.38)",marginBottom:32,letterSpacing:".3em",fontSize:11,textTransform:"uppercase"}}>13 · 03 · 2027 · Fuerteventura</p>
      <button onClick={onBack} style={{color:"rgba(255,255,255,.32)",fontSize:13,background:"none",border:"none",cursor:"pointer",textDecoration:"underline",textUnderlineOffset:4}}>
        Volver a la invitación
      </button>
    </motion.div>
  );
}

// ─── TOP BAR ──────────────────────────────────────────────────
function TopBar({musicOn,onToggleMusic,visible}){
  if(!visible) return null;
  return (
    <motion.div initial={{y:-50,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.5}}
      style={{position:"fixed",top:0,left:0,right:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 16px",background:"rgba(0,0,0,.35)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)"}}>
      <span style={{fontSize:10,letterSpacing:".3em",textTransform:"uppercase",color:"rgba(255,255,255,.55)"}}>S & A · 13.03.2027</span>
      <button onClick={onToggleMusic}
        style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.15)",borderRadius:9999,padding:"6px 14px",color:"rgba(255,255,255,.65)",fontSize:11,cursor:"pointer",letterSpacing:".15em",textTransform:"uppercase"}}>
        {musicOn?<Volume2 size={15}/>:<VolumeX size={15}/>}
      </button>
    </motion.div>
  );
}

// ─── NAV DOTS ─────────────────────────────────────────────────
function NavDots({active,total,goTo,visible}){
  if(!visible) return null;
  return (
    <div style={{position:"fixed",bottom:16,left:"50%",transform:"translateX(-50%)",zIndex:100,display:"flex",gap:6,background:"rgba(0,0,0,.3)",backdropFilter:"blur(12px)",borderRadius:9999,padding:"7px 12px"}}>
      {Array.from({length:total}).map((_,i)=>(
        <button key={i} onClick={()=>goTo(i)}
          style={{width:active===i?22:7,height:7,borderRadius:4,background:active===i?"#e5c56d":"rgba(255,255,255,.3)",border:"none",cursor:"pointer",padding:0,transition:"all .35s"}}/>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════════
export default function App(){
  const [active,          setActive]   =useState(0);
  const [musicOn,         setMusicOn]  =useState(false);
  const [muted,           setMuted]    =useState(false);
  const [exited,          setExited]   =useState(false);
  const [showNearby,      setShowNearby]=useState(false);

  const lastSwipe       =useRef(0);
  const touchStartY     =useRef(null);
  const touchStartX     =useRef(null);
  const isTransitioning =useRef(false);

  const opened=active>0;

  const goTo=useCallback((n)=>{
    const target=clamp(n,0,SLIDE_IDS.length-1);
    if(target===active||isTransitioning.current) return;
    isTransitioning.current=true;
    setActive(target);
    setTimeout(()=>{ isTransitioning.current=false; },850);
  },[active]);

  const next=useCallback(()=>goTo(active+1),[active,goTo]);
  const prev=useCallback(()=>goTo(active-1),[active,goTo]);

  // Wheel
  useEffect(()=>{
    const onWheel=(e)=>{
      const now=Date.now();
      if(now-lastSwipe.current<900||Math.abs(e.deltaY)<35) return;
      const sc=e.target.closest("[data-internal-scroll]");
      if(sc){
        const atBottom=sc.scrollTop+sc.clientHeight>=sc.scrollHeight-4;
        const atTop=sc.scrollTop<=2;
        if(e.deltaY>0&&!atBottom) return;
        if(e.deltaY<0&&!atTop) return;
      }
      lastSwipe.current=now;
      e.deltaY>0?next():prev();
    };
    window.addEventListener("wheel",onWheel,{passive:true});
    return ()=>window.removeEventListener("wheel",onWheel);
  },[next,prev]);

  // Touch
  const onTouchStart=(e)=>{
    touchStartY.current=e.touches[0].clientY;
    touchStartX.current=e.touches[0].clientX;
  };
  const onTouchEnd=(e)=>{
    if(touchStartY.current==null) return;
    const dy=touchStartY.current-e.changedTouches[0].clientY;
    const dx=Math.abs(touchStartX.current-e.changedTouches[0].clientX);
    touchStartY.current=null; touchStartX.current=null;
    if(dx>Math.abs(dy)*.8) return;
    const now=Date.now();
    if(now-lastSwipe.current<850||Math.abs(dy)<55) return;
    const sc=e.target.closest("[data-internal-scroll]");
    if(sc){
      const atBottom=sc.scrollTop+sc.clientHeight>=sc.scrollHeight-6;
      const atTop=sc.scrollTop<=4;
      if(dy>0&&!atBottom) return;
      if(dy<0&&!atTop) return;
    }
    lastSwipe.current=now;
    dy>0?next():prev();
  };

  const toggleMusic=()=>{
    if(!musicOn){setMusicOn(true);setMuted(false);}
    else setMuted(m=>!m);
  };

  return (
    <>
      <style>{CSS}</style>
      <AudioPlayer playing={musicOn} muted={muted}/>
      <TopBar musicOn={musicOn&&!muted} onToggleMusic={toggleMusic} visible={opened}/>
      <NavDots active={active} total={SLIDE_IDS.length} goTo={goTo} visible={opened}/>
      <NearbyModal open={showNearby} onClose={()=>setShowNearby(false)}/>
      <AnimatePresence>{exited&&<ExitScreen onBack={()=>setExited(false)}/>}</AnimatePresence>

      <div className="slides-container" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {/* 0 */ }<EnvelopeSlide index={0} active={active} onOpen={()=>goTo(1)} setMusicOn={setMusicOn}/>
        {/* 1 */ }<HeroSlide     index={1} active={active}/>
        {/* 2 */ }<GallerySlide  index={2} active={active}/>
        {/* 3 */ }<IslandSlide   index={3} active={active}/>
        {/* 4 */ }<VenueSlide    index={4} active={active}/>
        {/* 5 */ }<DetailsSlide  index={5} active={active}/>
        {/* 6 */ }<RSVPSlide     index={6} active={active} onShowAccommodation={setShowNearby}/>
        {/* 7 */ }<FarewellSlide index={7} active={active} onExit={()=>setExited(true)}/>
      </div>
    </>
  );
}
