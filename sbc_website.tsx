import { useState, useEffect, useRef } from "react";

const G1="#662c82", G2="#801f61", BLUE="#1272b8", DARK="#282560", GRAY="#55514f", OFF="#f8f7fc";
const grad=`linear-gradient(135deg,${G1},${G2})`;

function SBCLogo({size=60}) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="brainGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#801f61"/>
          <stop offset="100%" stopColor="#662c82"/>
        </radialGradient>
      </defs>
      {/* Brain / speech bubble shape */}
      <path d="M100 22 C58 22 28 52 28 88 C28 115 44 136 68 146 L68 158 C68 164 74 168 80 165 L96 157 C97 157 99 157 100 157 C142 157 172 127 172 88 C172 52 142 22 100 22 Z" fill="url(#brainGrad)" stroke="#888" strokeWidth="4"/>
      {/* Network nodes positions */}
      {/* Center */}
      <circle cx="100" cy="95" r="8" fill="white"/>
      {/* Top */}
      <circle cx="100" cy="48" r="7" fill="white"/>
      {/* Top-left */}
      <circle cx="64" cy="62" r="6.5" fill="white"/>
      {/* Top-right */}
      <circle cx="136" cy="62" r="6.5" fill="white"/>
      {/* Mid-left */}
      <circle cx="52" cy="95" r="6.5" fill="white"/>
      {/* Mid-right */}
      <circle cx="148" cy="95" r="6.5" fill="white"/>
      {/* Bot-left */}
      <circle cx="64" cy="128" r="6.5" fill="white"/>
      {/* Bot-right */}
      <circle cx="136" cy="128" r="6.5" fill="white"/>
      {/* Bottom tip */}
      <circle cx="100" cy="142" r="6" fill="white"/>
      {/* Lines from center */}
      <g stroke="white" strokeWidth="2.5" fill="none" opacity="0.9">
        <line x1="100" y1="95" x2="100" y2="48"/>
        <line x1="100" y1="95" x2="64" y2="62"/>
        <line x1="100" y1="95" x2="136" y2="62"/>
        <line x1="100" y1="95" x2="52" y2="95"/>
        <line x1="100" y1="95" x2="148" y2="95"/>
        <line x1="100" y1="95" x2="64" y2="128"/>
        <line x1="100" y1="95" x2="136" y2="128"/>
        <line x1="100" y1="95" x2="100" y2="142"/>
        {/* Outer ring connections */}
        <line x1="100" y1="48" x2="64" y2="62"/>
        <line x1="100" y1="48" x2="136" y2="62"/>
        <line x1="64" y1="62" x2="52" y2="95"/>
        <line x1="136" y1="62" x2="148" y2="95"/>
        <line x1="52" y1="95" x2="64" y2="128"/>
        <line x1="148" y1="95" x2="136" y2="128"/>
        <line x1="64" y1="128" x2="100" y2="142"/>
        <line x1="136" y1="128" x2="100" y2="142"/>
        {/* Blue polygon fill lines */}
        <line x1="64" y1="62" x2="136" y2="62"/>
        <line x1="52" y1="95" x2="148" y2="95"/>
        <line x1="64" y1="128" x2="136" y2="128"/>
      </g>
      {/* Blue polygon overlays */}
      <polygon points="100,48 136,62 100,95 64,62" fill="#1272b8" opacity="0.7"/>
      <polygon points="64,62 100,95 52,95" fill="#282560" opacity="0.7"/>
      <polygon points="136,62 148,95 100,95" fill="#282560" opacity="0.7"/>
      <polygon points="52,95 64,128 100,95" fill="#1272b8" opacity="0.6"/>
      <polygon points="148,95 136,128 100,95" fill="#1272b8" opacity="0.6"/>
      <polygon points="64,128 100,142 100,95" fill="#282560" opacity="0.65"/>
      <polygon points="136,128 100,142 100,95" fill="#1272b8" opacity="0.55"/>
      {/* Redraw nodes on top */}
      <circle cx="100" cy="95" r="8" fill="white"/>
      <circle cx="100" cy="48" r="7" fill="white"/>
      <circle cx="64" cy="62" r="6.5" fill="white"/>
      <circle cx="136" cy="62" r="6.5" fill="white"/>
      <circle cx="52" cy="95" r="6.5" fill="white"/>
      <circle cx="148" cy="95" r="6.5" fill="white"/>
      <circle cx="64" cy="128" r="6.5" fill="white"/>
      <circle cx="136" cy="128" r="6.5" fill="white"/>
      <circle cx="100" cy="142" r="6" fill="white"/>
    </svg>
  );
}

function NeuralBg() {
  const cvs = useRef(null);
  useEffect(()=>{
    const c=cvs.current; if(!c) return;
    const ctx=c.getContext("2d");
    let w=c.width=c.offsetWidth, h=c.height=c.offsetHeight;
    const pts=Array.from({length:30},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*2.5+1.5}));
    let af;
    const draw=()=>{
      ctx.clearRect(0,0,w,h);
      pts.forEach((a,i)=>pts.slice(i+1).forEach(b=>{
        const d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(255,255,255,${.18*(1-d/130)})`;ctx.lineWidth=.7;ctx.stroke();}
      }));
      pts.forEach(p=>{
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.5)";ctx.fill();
        p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      });
      af=requestAnimationFrame(draw);
    };
    draw();
    const ro=new ResizeObserver(()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;});
    ro.observe(c);
    return()=>{cancelAnimationFrame(af);ro.disconnect();};
  },[]);
  return <canvas ref={cvs} style={{position:"absolute",inset:0,width:"100%",height:"100%"}}/>;
}

function FadeIn({children,delay=0,style={}}) {
  const ref=useRef(null);
  const [v,setV]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true);},{threshold:.12});
    if(ref.current) obs.observe(ref.current);
    return()=>obs.disconnect();
  },[]);
  return <div ref={ref} style={{transition:`opacity .7s ${delay}s,transform .7s ${delay}s`,opacity:v?1:0,transform:v?"translateY(0)":"translateY(28px)",...style}}>{children}</div>;
}

const PROGS=[
  {ic:"📚",t:"Academic Tutoring",d:"Personalized sessions in various subjects for individual needs — in-person and online."},
  {ic:"📝",t:"Test Preparation",d:"Comprehensive prep for SAT, EST, AP, BETC, IB, A Level, O Level."},
  {ic:"🌐",t:"Language Courses",d:"Multi-language classes from beginner to advanced level."},
  {ic:"🎤",t:"Skill Development",d:"Workshops on public speaking, leadership, and time management."},
  {ic:"🏫",t:"After-School Programs",d:"Enrichment activities to support learning beyond the classroom."},
  {ic:"🎓",t:"University Counseling",d:"Support for international university applications — SAT, TOEFL, IELTS prep and more."},
  {ic:"👩‍🏫",t:"Teacher & Counselor Courses",d:"Montessori, Arabic for non-native speakers, and mental math coaching."},
  {ic:"👨‍👩‍👧",t:"Parent Programs",d:"Empowering parents with skills to align with their children's education."},
];
const VALS=[
  {n:"1",t:"Integrity",d:"Upholding the highest ethics and transparency in all our dealings."},
  {n:"2",t:"Excellence",d:"Striving for excellence in education and administration."},
  {n:"3",t:"Community",d:"Fostering belonging and collaboration among students, families, and staff."},
  {n:"4",t:"Innovation",d:"Embracing new ideas and adapting to the ever-changing educational landscape."},
  {n:"5",t:"Inclusivity",d:"Celebrating diversity and promoting an inclusive environment for all learners."},
];

export default function App() {
  const [sent,setSent]=useState(false);
  const [f,setF]=useState({name:"",email:"",msg:""});
  const [popup,setPopup]=useState(true);

  const scrollTo=id=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  const send=()=>{
    if(!f.name||!f.email||!f.msg) return;
    setSent(true);setF({name:"",email:"",msg:""});
    setTimeout(()=>setSent(false),4000);
  };

  const navLinks=[{l:"About",id:"about"},{l:"Programs",id:"programs"},{l:"Values",id:"values"},{l:"Community",id:"community"},{l:"Contact",id:"contact"}];

  return (
    <div style={{fontFamily:"'Cairo','Tajawal',sans-serif",background:OFF,overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .hov-card{transition:transform .3s,box-shadow .3s;cursor:default;}
        .hov-card:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 16px 40px rgba(102,44,130,.18)!important;}
        .nb{background:none;border:none;cursor:pointer;font-family:'Cairo',sans-serif;}
        .btn-p{background:${grad};color:#fff;border:none;cursor:pointer;font-family:'Cairo',sans-serif;font-weight:700;border-radius:50px;padding:13px 32px;font-size:1rem;transition:opacity .2s,transform .2s;}
        .btn-p:hover{opacity:.88;transform:scale(1.04);}
        .btn-o{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.7);cursor:pointer;font-family:'Cairo',sans-serif;font-weight:600;border-radius:50px;padding:11px 28px;font-size:.95rem;transition:background .2s;}
        .btn-o:hover{background:rgba(255,255,255,.15);}
        .soc:hover{transform:scale(1.06);}
        .soc{transition:transform .2s;text-decoration:none;}
        input,textarea{font-family:'Cairo',sans-serif;outline:none;}
        input:focus,textarea:focus{border-color:${G1}!important;}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:${G1};border-radius:3px}
      `}</style>

      {/* SUMMER CAMP POPUP */}
      {popup && (
        <div style={{position:"fixed",inset:0,zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}
          onClick={()=>setPopup(false)}>
          <div style={{position:"absolute",inset:0,background:"rgba(40,37,96,0.75)",backdropFilter:"blur(4px)"}}/>
          <div onClick={e=>e.stopPropagation()} style={{position:"relative",maxWidth:420,width:"100%",borderRadius:24,overflow:"hidden",boxShadow:"0 24px 80px rgba(0,0,0,0.45)",animation:"popIn .4s cubic-bezier(.34,1.56,.64,1)"}}>
            <style>{`@keyframes popIn{from{opacity:0;transform:scale(.75)}to{opacity:1;transform:scale(1)}}`}</style>
            {/* Top purple blobs */}
            <div style={{background:"#fff",position:"relative",padding:"28px 28px 24px",textAlign:"center"}}>
              {/* Purple circles decoration */}
              <div style={{position:"absolute",top:-30,left:-30,width:90,height:90,borderRadius:"50%",background:G1,opacity:.9}}/>
              <div style={{position:"absolute",top:-20,right:-20,width:60,height:60,borderRadius:"50%",background:G2,opacity:.8}}/>
              {/* Logo */}
              <div style={{position:"relative",zIndex:1,display:"flex",justifyContent:"center",marginBottom:8}}>
                <SBCLogo size={52}/>
              </div>
              {/* Summer Camp title */}
              <div style={{position:"relative",zIndex:1}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:4}}>
                  <span style={{fontSize:"2rem"}}>☀️</span>
                  <div>
                    <div style={{fontWeight:900,fontSize:"2.4rem",lineHeight:1,background:"linear-gradient(135deg,#7b2fbe,#a020f0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontFamily:"'Cairo',sans-serif",letterSpacing:"-1px"}}>Summer</div>
                    <div style={{fontWeight:900,fontSize:"2rem",lineHeight:1,background:"linear-gradient(135deg,#5b21b6,#7c3aed)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontFamily:"'Cairo',sans-serif"}}>Camp</div>
                  </div>
                  <span style={{fontSize:"1.5rem"}}>🎩</span>
                </div>
                <div style={{background:BLUE,color:"#fff",fontWeight:800,fontSize:"1.05rem",borderRadius:8,display:"inline-block",padding:"4px 20px",marginBottom:10,letterSpacing:".03em"}}>2026</div>
              </div>
              {/* Arabic headline */}
              <div style={{position:"relative",zIndex:1,fontFamily:"'Cairo',sans-serif"}}>
                <p style={{color:DARK,fontSize:"1.25rem",fontWeight:700,marginBottom:4,direction:"rtl"}}>الصيف ليس</p>
                <div style={{background:BLUE,color:"#fff",fontWeight:800,fontSize:"1.1rem",borderRadius:10,padding:"6px 24px",display:"inline-block",marginBottom:12,direction:"rtl"}}>فقط للتسلية</div>
                <p style={{color:GRAY,fontSize:".95rem",fontWeight:600,lineHeight:1.6,direction:"rtl",marginBottom:6}}>خلي قرارك تطوير مهارات ابنك في الصيف</p>
                <div style={{background:`linear-gradient(135deg,${DARK},${G1})`,borderRadius:10,padding:"8px 20px",marginBottom:10,direction:"rtl"}}>
                  <p style={{color:"#fff",fontSize:".88rem",fontWeight:700}}>وسجل معنا في النادي الصيفي لعام 2026</p>
                </div>
                <p style={{color:GRAY,fontSize:".82rem",lineHeight:1.6,direction:"rtl",marginBottom:14}}>ضمن أنشطة، ومهارات، وأيام كلها طاقة إيجابية<br/>ضمن بيئة آمنة وممتعة</p>
                {/* Contact */}
                <div style={{background:OFF,borderRadius:12,padding:"10px 16px",marginBottom:14,direction:"rtl"}}>
                  <p style={{color:DARK,fontSize:".8rem",fontWeight:700,marginBottom:4}}>للتسجيل والاستفسار:</p>
                  <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
                    <a href="tel:0771077779" style={{color:G1,fontWeight:800,fontSize:"1rem",textDecoration:"none"}}>0771077779</a>
                    <a href="tel:0775410055" style={{color:G1,fontWeight:800,fontSize:"1rem",textDecoration:"none"}}>0775410055</a>
                  </div>
                </div>
                <button className="btn-p" style={{width:"100%",borderRadius:12,fontSize:"1rem"}} onClick={()=>{ setPopup(false); scrollTo("contact"); }}>
                  سجّل الآن 🎓
                </button>
              </div>
            </div>
          </div>
          {/* Close button */}
          <button onClick={()=>setPopup(false)}
            style={{position:"absolute",top:16,right:16,background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:36,height:36,borderRadius:"50%",fontSize:"1.2rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,transition:"background .2s"}}
            onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,.35)"}
            onMouseOut={e=>e.currentTarget.style.background="rgba(255,255,255,.2)"}>✕</button>
        </div>
      )}

      {/* HEADER */}
      <header style={{position:"sticky",top:0,zIndex:100,background:"rgba(255,255,255,.97)",backdropFilter:"blur(10px)",boxShadow:"0 2px 16px rgba(102,44,130,.08)",padding:"0 20px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:66}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <SBCLogo size={52}/>
            <div>
              <div style={{fontWeight:800,fontSize:"1rem",color:DARK,lineHeight:1.1}}>Smart Brains</div>
              <div style={{fontWeight:700,fontSize:".62rem",color:G1,letterSpacing:".1em",textTransform:"uppercase"}}>Center</div>
            </div>
          </div>
          <nav style={{display:"flex",gap:2}}>
            {navLinks.map(({l,id})=>(
              <button key={id} className="nb" onClick={()=>scrollTo(id)}
                style={{fontSize:".88rem",fontWeight:600,color:DARK,padding:"6px 12px",borderRadius:20,transition:"background .2s,color .2s"}}
                onMouseOver={e=>{e.currentTarget.style.background=OFF;e.currentTarget.style.color=G1;}}
                onMouseOut={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color=DARK;}}>{l}</button>
            ))}
          </nav>
          <button className="btn-p" style={{padding:"9px 20px",fontSize:".88rem"}} onClick={()=>scrollTo("contact")}>Enroll Now →</button>
        </div>
      </header>

      {/* HERO */}
      <section style={{position:"relative",minHeight:"90vh",display:"flex",alignItems:"center",background:grad,overflow:"hidden"}}>
        <NeuralBg/>
        <div style={{position:"absolute",inset:0,background:"rgba(40,37,96,.2)"}}/>
        <div style={{position:"relative",zIndex:2,maxWidth:1100,margin:"0 auto",padding:"60px 24px",textAlign:"center",width:"100%"}}>
          <FadeIn>
            <div style={{display:"inline-block",background:"rgba(255,255,255,.12)",border:"1px solid rgba(255,255,255,.25)",borderRadius:50,padding:"6px 20px",marginBottom:22}}>
              <span style={{color:"rgba(255,255,255,.9)",fontSize:".82rem",fontWeight:600,letterSpacing:".06em"}}>🎓 Amman, Jordan — Est. 2022</span>
            </div>
          </FadeIn>
          <FadeIn delay={.1}>
            <h1 style={{color:"#fff",fontSize:"clamp(2rem,5vw,3.6rem)",fontWeight:800,lineHeight:1.2,marginBottom:8}}>مركز العقول الذكية</h1>
            <h2 style={{color:"rgba(255,255,255,.85)",fontSize:"clamp(1.2rem,2.5vw,1.9rem)",fontWeight:600,marginBottom:18}}>Smart Brains Center</h2>
          </FadeIn>
          <FadeIn delay={.2}>
            <p style={{color:"rgba(255,255,255,.8)",fontSize:"1.05rem",maxWidth:580,margin:"0 auto 32px",lineHeight:1.75}}>
              A premier educational institution fostering academic excellence, personal growth, and lifelong learning for students of all ages.
            </p>
          </FadeIn>
          <FadeIn delay={.3}>
            <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
              <button className="btn-p" style={{background:"rgba(255,255,255,.95)",color:G1,fontSize:"1rem",padding:"13px 34px"}} onClick={()=>scrollTo("programs")}>Explore Programs</button>
              <button className="btn-o" onClick={()=>scrollTo("about")}>Who We Are</button>
            </div>
          </FadeIn>
          <FadeIn delay={.45}>
            <div style={{display:"flex",gap:36,justifyContent:"center",marginTop:50,flexWrap:"wrap"}}>
              {[["500+","Students Served"],["10+","Programs"],["2022","Est. in Amman"]].map(([n,l])=>(
                <div key={l} style={{textAlign:"center"}}>
                  <div style={{color:"#fff",fontSize:"2.2rem",fontWeight:800}}>{n}</div>
                  <div style={{color:"rgba(255,255,255,.65)",fontSize:".82rem",fontWeight:500}}>{l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{padding:"76px 24px",background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <FadeIn><SectionHeader label="Who We Are" title="About Smart Brains Center"/></FadeIn>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:28,marginTop:44}}>
            {[
              {ic:"🎯",accent:G1,t:"Our Mission",d:"To provide transformative educational experiences that empower students to reach their fullest potential — cultivating critical thinking, creativity, and a lifelong love of learning."},
              {ic:"🔭",accent:BLUE,t:"Our Vision",d:"To be a leading educational center known for excellence, inclusivity, cultural diversity, and innovation in learning practices — across Jordan and beyond."},
              {ic:"🏛️",accent:G2,t:"Our Story",d:"Founded in 2022 on Wasfi Al Tal Street, Amman, Smart Brains Center has built a reputation for quality education, innovative teaching, and a warm community where students feel at home."},
            ].map(({ic,accent,t,d},i)=>(
              <FadeIn key={t} delay={i*.1}>
                <div className="hov-card" style={{background:OFF,borderRadius:18,padding:32,borderLeft:`5px solid ${accent}`,boxShadow:"0 2px 12px rgba(0,0,0,.05)"}}>
                  <div style={{fontSize:"1.8rem",marginBottom:10}}>{ic}</div>
                  <h3 style={{color:DARK,fontWeight:700,fontSize:"1.05rem",marginBottom:8}}>{t}</h3>
                  <p style={{color:GRAY,lineHeight:1.75,fontSize:".9rem"}}>{d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" style={{padding:"76px 24px",background:OFF}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <FadeIn><SectionHeader label="What We Offer" title="Our Programs"/></FadeIn>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:20,marginTop:44}}>
            {PROGS.map(({ic,t,d},i)=>(
              <FadeIn key={t} delay={i*.06}>
                <div className="hov-card" style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 3px 16px rgba(102,44,130,.07)"}}>
                  <div style={{fontSize:"1.8rem",marginBottom:12}}>{ic}</div>
                  <h3 style={{color:DARK,fontWeight:700,fontSize:".95rem",marginBottom:7}}>{t}</h3>
                  <p style={{color:GRAY,fontSize:".84rem",lineHeight:1.7}}>{d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section id="values" style={{padding:"76px 24px",background:grad,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-80,width:320,height:320,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
        <div style={{maxWidth:1100,margin:"0 auto",position:"relative",zIndex:1}}>
          <FadeIn><SectionHeader label="What Drives Us" title="Our Core Values" dark/></FadeIn>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:18,marginTop:44}}>
            {VALS.map(({n,t,d},i)=>(
              <FadeIn key={n} delay={i*.08}>
                <div className="hov-card" style={{background:"rgba(255,255,255,.1)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,.2)",borderRadius:16,padding:24,textAlign:"center",boxShadow:"0 4px 20px rgba(0,0,0,.08)"}}>
                  <div style={{width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,.2)",color:"#fff",fontWeight:800,fontSize:"1.2rem",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}>{n}</div>
                  <h3 style={{color:"#fff",fontWeight:700,fontSize:".95rem",marginBottom:7}}>{t}</h3>
                  <p style={{color:"rgba(255,255,255,.72)",fontSize:".82rem",lineHeight:1.65}}>{d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{padding:"56px 24px",background:"#fff",textAlign:"center"}}>
        <FadeIn>
          <div style={{maxWidth:600,margin:"0 auto"}}>
            <div style={{fontSize:"3rem",color:G1,lineHeight:1}}>❝</div>
            <p style={{color:DARK,fontSize:"1.3rem",fontWeight:700,fontStyle:"italic",margin:"10px 0",lineHeight:1.6}}>Smart Brains Center feels like home.</p>
            <p style={{color:GRAY,fontSize:".88rem"}}>— A Happy Student & Family</p>
          </div>
        </FadeIn>
      </section>

      {/* SOCIAL */}
      <section id="community" style={{padding:"76px 24px",background:OFF,textAlign:"center"}}>
        <div style={{maxWidth:860,margin:"0 auto"}}>
          <FadeIn><SectionHeader label="Stay Connected" title="Join Our Community"/></FadeIn>
          <FadeIn delay={.1}>
            <p style={{color:GRAY,maxWidth:500,margin:"0 auto 40px",lineHeight:1.75,marginTop:14}}>
              Follow us for news, events, and inspiration. Be part of the Smart Brains family online!
            </p>
          </FadeIn>
          <div style={{display:"flex",gap:24,justifyContent:"center",flexWrap:"wrap"}}>
            <FadeIn delay={.15}>
              <a href="https://www.facebook.com/share/18pgPJt6Bj/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="soc"
                style={{background:"linear-gradient(135deg,#1877f2,#0d5abf)",borderRadius:20,padding:"28px 38px",color:"#fff",display:"block",minWidth:190,boxShadow:"0 8px 30px rgba(24,119,242,.28)"}}>
                <div style={{fontSize:"2.2rem",marginBottom:8}}>📘</div>
                <div style={{fontWeight:800,fontSize:"1.05rem"}}>Facebook</div>
                <div style={{opacity:.75,fontSize:".82rem",marginTop:4}}>@SmartBrains</div>
                <div style={{marginTop:14,background:"rgba(255,255,255,.18)",borderRadius:50,padding:"7px 16px",fontSize:".82rem",fontWeight:600}}>Follow Us →</div>
              </a>
            </FadeIn>
            <FadeIn delay={.2}>
              <a href="https://www.instagram.com/smart_brains.center?igsh=OGN3eTU2cWRneWR5" target="_blank" rel="noopener noreferrer" className="soc"
                style={{background:"linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",borderRadius:20,padding:"28px 38px",color:"#fff",display:"block",minWidth:190,boxShadow:"0 8px 30px rgba(220,39,67,.25)"}}>
                <div style={{fontSize:"2.2rem",marginBottom:8}}>📸</div>
                <div style={{fontWeight:800,fontSize:"1.05rem"}}>Instagram</div>
                <div style={{opacity:.75,fontSize:".82rem",marginTop:4}}>@smart_brains.center</div>
                <div style={{marginTop:14,background:"rgba(255,255,255,.18)",borderRadius:50,padding:"7px 16px",fontSize:".82rem",fontWeight:600}}>Follow Us →</div>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{padding:"76px 24px",background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <FadeIn><SectionHeader label="Get In Touch" title="Contact Us"/></FadeIn>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:40,marginTop:48,alignItems:"start"}}>
            <FadeIn>
              <div>
                <h3 style={{color:DARK,fontWeight:700,fontSize:"1.1rem",marginBottom:20}}>Send Us a Message</h3>
                {sent && <div style={{background:"#e8f5e9",border:"1px solid #66bb6a",borderRadius:10,padding:"11px 16px",marginBottom:14,color:"#2e7d32",fontWeight:600,fontSize:".9rem"}}>✅ Message sent! We'll get back to you soon.</div>}
                <div style={{display:"flex",flexDirection:"column",gap:12}}>
                  <input placeholder="Your Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}
                    style={{padding:"12px 15px",borderRadius:12,border:"1.5px solid #ddd",fontSize:".92rem",color:DARK,transition:"border-color .2s"}}/>
                  <input placeholder="Email Address" value={f.email} onChange={e=>setF({...f,email:e.target.value})}
                    style={{padding:"12px 15px",borderRadius:12,border:"1.5px solid #ddd",fontSize:".92rem",color:DARK}}/>
                  <textarea rows={5} placeholder="Your message..." value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}
                    style={{padding:"12px 15px",borderRadius:12,border:"1.5px solid #ddd",fontSize:".92rem",color:DARK,resize:"vertical"}}/>
                  <button className="btn-p" style={{alignSelf:"flex-start"}} onClick={send}>Send Message ✉️</button>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={.1}>
              <div style={{display:"flex",flexDirection:"column",gap:18}}>
                <h3 style={{color:DARK,fontWeight:700,fontSize:"1.1rem"}}>Our Information</h3>
                {[
                  {ic:"📍",l:"Address",v:"Wasfi Al Tal Street, Amman, Jordan"},
                  {ic:"📞",l:"Phone",v:"064386083 / 0771077779"},
                  {ic:"✉️",l:"Email",v:"info@smartbrainsjo.com"},
                  {ic:"🌐",l:"Website",v:"sbrains.center"},
                ].map(({ic,l,v})=>(
                  <div key={l} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                    <div style={{width:42,height:42,borderRadius:11,background:OFF,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0}}>{ic}</div>
                    <div>
                      <div style={{color:GRAY,fontSize:".72rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".07em"}}>{l}</div>
                      <div style={{color:DARK,fontWeight:600,fontSize:".9rem",marginTop:2}}>{v}</div>
                    </div>
                  </div>
                ))}
                <div style={{marginTop:4,padding:18,background:OFF,borderRadius:14}}>
                  <div style={{color:G1,fontWeight:700,fontSize:".85rem",marginBottom:10}}>Follow Us</div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    <a href="https://www.facebook.com/share/18pgPJt6Bj/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"
                      style={{background:"#1877f2",color:"#fff",borderRadius:9,padding:"7px 16px",textDecoration:"none",fontWeight:700,fontSize:".82rem"}}>f Facebook</a>
                    <a href="https://www.instagram.com/smart_brains.center?igsh=OGN3eTU2cWRneWR5" target="_blank" rel="noopener noreferrer"
                      style={{background:"linear-gradient(135deg,#f09433,#dc2743,#bc1888)",color:"#fff",borderRadius:9,padding:"7px 16px",textDecoration:"none",fontWeight:700,fontSize:".82rem"}}>📸 Instagram</a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{background:DARK,color:"rgba(255,255,255,.7)",padding:"38px 24px 24px",textAlign:"center"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:18}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🧠</div>
            <div style={{fontWeight:800,fontSize:"1rem",color:"#fff"}}>Smart Brains Center</div>
          </div>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginBottom:18}}>
            {[{l:"About",id:"about"},{l:"Programs",id:"programs"},{l:"Values",id:"values"},{l:"Community",id:"community"},{l:"Contact",id:"contact"}].map(({l,id})=>(
              <button key={id} className="nb" onClick={()=>scrollTo(id)}
                style={{fontSize:".84rem",fontWeight:500,color:"rgba(255,255,255,.55)",transition:"color .2s"}}
                onMouseOver={e=>e.currentTarget.style.color="#fff"} onMouseOut={e=>e.currentTarget.style.color="rgba(255,255,255,.55)"}>{l}</button>
            ))}
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,.1)",paddingTop:18,fontSize:".78rem",color:"rgba(255,255,255,.35)"}}>
            © {new Date().getFullYear()} Smart Brains Center — مركز العقول الذكية. All rights reserved. | Amman, Jordan
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({label,title,dark}) {
  const G1="#662c82",G2="#801f61";
  return (
    <div style={{textAlign:"center"}}>
      <span style={{color:dark?"rgba(255,255,255,.65)":G1,fontWeight:700,fontSize:".8rem",letterSpacing:".1em",textTransform:"uppercase"}}>{label}</span>
      <h2 style={{color:dark?"#fff":"#282560",fontSize:"clamp(1.6rem,3vw,2.3rem)",fontWeight:800,marginTop:7}}>{title}</h2>
      <div style={{width:56,height:4,background:`linear-gradient(135deg,${G1},${G2})`,borderRadius:2,margin:"12px auto 0",opacity:dark?.5:1}}/>
    </div>
  );
}
