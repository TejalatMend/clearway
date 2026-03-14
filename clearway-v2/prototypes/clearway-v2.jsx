import { useState } from "react";

// ─── SHARED DATA ──────────────────────────────────────────────────────────────
const MOODS = [
  { label: "Struggling", emoji: "🌧", color: "#90a4ae", bg: "rgba(144,164,174,0.12)" },
  { label: "Low",        emoji: "☁️",  color: "#78909c", bg: "rgba(120,144,156,0.12)" },
  { label: "Okay",       emoji: "🌤",  color: "#ffb74d", bg: "rgba(255,183,77,0.12)"  },
  { label: "Good",       emoji: "🌿",  color: "#66bb6a", bg: "rgba(102,187,106,0.12)" },
  { label: "Great",      emoji: "☀️",  color: "#4a7c59", bg: "rgba(74,124,89,0.12)"   },
];

const WEEK_MOODS = [
  { day: "M", mood: 3, note: "" },
  { day: "T", mood: 4, note: "Good therapy session" },
  { day: "W", mood: 2, note: "" },
  { day: "T", mood: 3, note: "" },
  { day: "F", mood: 4, note: "Slept well" },
  { day: "S", mood: 3, note: "" },
  { day: "S", mood: null, note: "" },
];

const EXERCISES = [
  { id: 1, title: "Box Breathing",       duration: "4 min",  type: "Breathing",      assigned: true,  done: false, icon: "◈", desc: "A simple 4-4-4-4 breathing pattern to activate your parasympathetic nervous system and reduce acute anxiety." },
  { id: 2, title: "Thought Record",      duration: "8 min",  type: "CBT",            assigned: true,  done: true,  icon: "◇", desc: "Identify and challenge an automatic negative thought from this week." },
  { id: 3, title: "Body Scan",           duration: "10 min", type: "Mindfulness",    assigned: false, done: false, icon: "◉", desc: "A guided body awareness practice to notice tension and release it progressively." },
  { id: 4, title: "Gratitude Log",       duration: "3 min",  type: "Positive CBT",   assigned: false, done: false, icon: "✦", desc: "Write three specific things you noticed today, however small." },
];

const PHQ_TREND = [18,15,12,9,7,5,4];
const MOOD_WEEK  = [3,4,2,3,4,3];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function Sparkline({ data, color="#4a7c59", width=80, height=28, filled=false }) {
  const max = Math.max(...data), min = Math.min(...data), range = max-min||1;
  const pts = data.map((v,i)=>`${(i/(data.length-1))*width},${height-((v-min)/range)*(height-4)+2}`).join(" ");
  const area = `${pts} ${width},${height} 0,${height}`;
  return (
    <svg width={width} height={height} style={{overflow:"visible",display:"block"}}>
      {filled && <polygon points={area} fill={color} opacity="0.12"/>}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={data.map((v,i)=>(i/(data.length-1))*width).slice(-1)[0]} cy={height-((data[data.length-1]-min)/range)*(height-4)+2} r="3.5" fill={color}/>
    </svg>
  );
}

// ─── FLOW SWITCHER ─────────────────────────────────────────────────────────────
function FlowSwitcher({ current, onChange }) {
  const [open, setOpen] = useState(false);
  const flows = [
    { id:"home",       label:"Patient · Home"         },
    { id:"checkin",    label:"Daily Check-In"          },
    { id:"session",    label:"Session Prep"            },
    { id:"exercise",   label:"Exercises"               },
    { id:"progress",   label:"My Progress"             },
    { id:"provider",   label:"Provider Dashboard"      },
    { id:"onboarding", label:"Onboarding Flow"         },
    { id:"landing",    label:"Landing / Pricing"       },
  ];
  return (
    <div style={{position:"fixed",bottom:24,right:24,zIndex:1000}}>
      {open && (
        <div style={{
          position:"absolute",bottom:48,right:0,
          background:"#1a2e1a",borderRadius:"16px",padding:"8px",
          boxShadow:"0 16px 48px rgba(0,0,0,0.3)",minWidth:220,
          border:"1px solid rgba(255,255,255,0.08)"
        }}>
          {flows.map(f=>(
            <div key={f.id} onClick={()=>{onChange(f.id);setOpen(false);}} style={{
              padding:"10px 16px",borderRadius:"10px",cursor:"pointer",
              fontSize:"13px",fontWeight:current===f.id?700:400,
              color:current===f.id?"#a5d6a7":"rgba(255,255,255,0.65)",
              background:current===f.id?"rgba(111,166,125,0.2)":"transparent",
              fontFamily:"'DM Sans',sans-serif"
            }}>{f.label}</div>
          ))}
        </div>
      )}
      <button onClick={()=>setOpen(o=>!o)} style={{
        width:40,height:40,borderRadius:"50%",
        background:"#1a2e1a",border:"1px solid rgba(255,255,255,0.12)",
        color:"rgba(255,255,255,0.6)",fontSize:"16px",cursor:"pointer",
        display:"flex",alignItems:"center",justifyContent:"center",
        boxShadow:"0 4px 16px rgba(0,0,0,0.25)"
      }}>{open?"×":"⊞"}</button>
    </div>
  );
}

// ─── PATIENT HOME ─────────────────────────────────────────────────────────────
function PatientHome({ onFlow }) {
  const streak = 8;
  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",paddingBottom:80}}>
      {/* Top bar */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <div>
          <div style={{fontSize:"13px",color:"#6a8a6a",fontWeight:500}}>Wednesday, March 11</div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:"22px",color:"#1a2e1a",fontWeight:700,marginTop:"2px"}}>Good afternoon, Marcus.</div>
        </div>
        <div style={{width:40,height:40,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{color:"white",fontSize:"14px",fontWeight:700}}>MW</span>
        </div>
      </div>

      <div style={{padding:"0 24px",display:"flex",flexDirection:"column",gap:"16px",maxWidth:480,margin:"0 auto"}}>

        {/* Streak card */}
        <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:"24px",padding:"24px",color:"white",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",right:-16,top:-16,width:100,height:100,borderRadius:"50%",background:"rgba(111,166,125,0.1)"}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>Weekly streak</div>
              <div style={{display:"flex",alignItems:"baseline",gap:"6px"}}>
                <span style={{fontSize:"48px",fontFamily:"'Fraunces',serif",fontWeight:700,lineHeight:1}}>{streak}</span>
                <span style={{fontSize:"16px",color:"rgba(255,255,255,0.6)"}}>weeks</span>
              </div>
              <div style={{fontSize:"13px",color:"rgba(255,255,255,0.55)",marginTop:"6px"}}>You've checked in every week since starting therapy.</div>
            </div>
            <div style={{fontSize:"32px"}}>🔥</div>
          </div>
          {/* Week dots */}
          <div style={{display:"flex",gap:"8px",marginTop:"20px"}}>
            {WEEK_MOODS.map((d,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                <div style={{width:"100%",height:6,borderRadius:"3px",background:d.mood?MOODS[d.mood].color:"rgba(255,255,255,0.1)"}}/>
                <span style={{fontSize:"9px",color:"rgba(255,255,255,0.35)"}}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Today's check-in CTA */}
        <div onClick={()=>onFlow("checkin")} style={{background:"white",borderRadius:"20px",padding:"20px 24px",border:"1px solid #e8f0e8",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:"14px",alignItems:"center"}}>
            <div style={{width:44,height:44,borderRadius:"14px",background:"rgba(255,183,77,0.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px"}}>☀️</div>
            <div>
              <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>How are you today?</div>
              <div style={{fontSize:"13px",color:"#8aa88a",marginTop:"2px"}}>Daily check-in · 30 seconds</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <div style={{padding:"4px 10px",borderRadius:"8px",background:"rgba(255,183,77,0.12)",color:"#b87a00",fontSize:"11px",fontWeight:700}}>Due</div>
            <span style={{color:"#c8d8c8",fontSize:"18px"}}>›</span>
          </div>
        </div>

        {/* Session prep CTA */}
        <div onClick={()=>onFlow("session")} style={{background:"linear-gradient(135deg,rgba(74,124,89,0.08),rgba(111,166,125,0.04))",borderRadius:"20px",padding:"20px 24px",border:"1.5px solid rgba(74,124,89,0.2)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:"14px",alignItems:"center"}}>
            <div style={{width:44,height:44,borderRadius:"14px",background:"rgba(74,124,89,0.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px"}}>🗓</div>
            <div>
              <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>Session prep</div>
              <div style={{fontSize:"13px",color:"#6fa67d",marginTop:"2px",fontWeight:500}}>Today 2:00 PM · Dr. Rivera</div>
            </div>
          </div>
          <span style={{color:"#4a7c59",fontSize:"18px"}}>›</span>
        </div>

        {/* PHQ progress */}
        <div onClick={()=>onFlow("progress")} style={{background:"white",borderRadius:"20px",padding:"20px 24px",border:"1px solid #e8f0e8",cursor:"pointer"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"16px"}}>
            <div>
              <div style={{fontSize:"12px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px"}}>PHQ-9 Progress</div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",fontWeight:700,lineHeight:1,marginTop:"4px"}}>4 <span style={{fontSize:"14px",color:"#4a7c59",fontWeight:500}}>minimal</span></div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",marginBottom:"4px"}}>13 weeks</div>
              <Sparkline data={PHQ_TREND} color="#4a7c59" filled={true}/>
              <div style={{fontSize:"11px",color:"#4a7c59",marginTop:"4px",fontWeight:600}}>↓ 14 points</div>
            </div>
          </div>
          <div style={{padding:"12px 16px",borderRadius:"12px",background:"rgba(74,124,89,0.06)",border:"1px solid rgba(74,124,89,0.12)"}}>
            <div style={{fontSize:"13px",color:"#4a6741",lineHeight:1.5}}>You've been in the <strong>minimal</strong> range for 3 weeks. That's real, measurable progress. 🌿</div>
          </div>
        </div>

        {/* Assigned exercise */}
        <div onClick={()=>onFlow("exercise")} style={{background:"white",borderRadius:"20px",padding:"20px 24px",border:"1px solid #e8f0e8",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:"14px",alignItems:"center"}}>
            <div style={{width:44,height:44,borderRadius:"14px",background:"rgba(74,124,89,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",color:"#4a7c59",fontWeight:700}}>◈</div>
            <div>
              <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>Box Breathing</div>
              <div style={{fontSize:"13px",color:"#8aa88a",marginTop:"2px"}}>Assigned by Dr. Rivera · 4 min</div>
            </div>
          </div>
          <div style={{padding:"6px 14px",borderRadius:"10px",background:"rgba(74,124,89,0.1)",color:"#4a7c59",fontSize:"12px",fontWeight:700}}>Start</div>
        </div>

      </div>
    </div>
  );
}

// ─── DAILY CHECK-IN ───────────────────────────────────────────────────────────
function DailyCheckin({ onFlow }) {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState(null);
  const [sleep, setSleep] = useState(null);
  const [note, setNote] = useState("");

  const sleepOptions = ["< 5 hrs","5–6 hrs","6–7 hrs","7–8 hrs","8+ hrs"];

  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <button onClick={()=>onFlow("home")} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer",fontWeight:500}}>← Back</button>
        <div style={{display:"flex",gap:"6px"}}>
          {[0,1,2].map(i=>(
            <div key={i} style={{width:i===step?24:6,height:6,borderRadius:"3px",background:i<=step?"#4a7c59":"#d4e4d4",transition:"width 0.3s"}}/>
          ))}
        </div>
        <div style={{width:60}}/>
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px",maxWidth:480,margin:"0 auto",width:"100%"}}>

        {step===0 && (
          <div style={{animation:"fadeUp 0.3s ease"}}>
            <div style={{textAlign:"center",marginBottom:"40px"}}>
              <div style={{fontSize:"48px",marginBottom:"16px"}}>🌤</div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 8px"}}>How are you feeling right now?</h2>
              <p style={{color:"#8aa88a",margin:0,fontSize:"15px"}}>Be honest — this is just for you and Dr. Rivera.</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
              {MOODS.map((m,i)=>(
                <div key={i} onClick={()=>setMood(i)} style={{
                  display:"flex",alignItems:"center",gap:"16px",
                  padding:"16px 20px",borderRadius:"16px",cursor:"pointer",
                  background:mood===i?m.bg:"white",
                  border:mood===i?`2px solid ${m.color}`:"1.5px solid #e8f0e8",
                  transition:"all 0.15s"
                }}>
                  <span style={{fontSize:"24px"}}>{m.emoji}</span>
                  <span style={{fontSize:"16px",fontWeight:mood===i?700:500,color:mood===i?"#1a2e1a":"#4a6741"}}>{m.label}</span>
                  {mood===i && <span style={{marginLeft:"auto",color:m.color,fontSize:"18px"}}>✓</span>}
                </div>
              ))}
            </div>
            <button onClick={()=>{if(mood!==null)setStep(1);}} style={{
              width:"100%",marginTop:"24px",padding:"16px",borderRadius:"14px",border:"none",
              background:mood!==null?"linear-gradient(135deg,#4a7c59,#6fa67d)":"#e0ece0",
              color:mood!==null?"white":"#8aa88a",fontWeight:700,cursor:mood!==null?"pointer":"default",fontSize:"16px"
            }}>Continue</button>
          </div>
        )}

        {step===1 && (
          <div>
            <div style={{textAlign:"center",marginBottom:"40px"}}>
              <div style={{fontSize:"48px",marginBottom:"16px"}}>😴</div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 8px"}}>How did you sleep last night?</h2>
              <p style={{color:"#8aa88a",margin:0,fontSize:"15px"}}>Sleep has a big effect on mood.</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
              {sleepOptions.map((s,i)=>(
                <div key={i} onClick={()=>setSleep(i)} style={{
                  padding:"16px",borderRadius:"14px",cursor:"pointer",textAlign:"center",
                  background:sleep===i?"rgba(74,124,89,0.1)":"white",
                  border:sleep===i?"2px solid #4a7c59":"1.5px solid #e8f0e8",
                  fontSize:"15px",fontWeight:sleep===i?700:500,
                  color:sleep===i?"#1a2e1a":"#4a6741"
                }}>{s}</div>
              ))}
            </div>
            <button onClick={()=>{if(sleep!==null)setStep(2);}} style={{
              width:"100%",marginTop:"24px",padding:"16px",borderRadius:"14px",border:"none",
              background:sleep!==null?"linear-gradient(135deg,#4a7c59,#6fa67d)":"#e0ece0",
              color:sleep!==null?"white":"#8aa88a",fontWeight:700,cursor:sleep!==null?"pointer":"default",fontSize:"16px"
            }}>Continue</button>
          </div>
        )}

        {step===2 && (
          <div>
            <div style={{textAlign:"center",marginBottom:"32px"}}>
              <div style={{fontSize:"48px",marginBottom:"16px"}}>✏️</div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 8px"}}>Anything on your mind?</h2>
              <p style={{color:"#8aa88a",margin:0,fontSize:"15px"}}>Optional — a word or two is fine.</p>
            </div>
            <textarea
              value={note}
              onChange={e=>setNote(e.target.value)}
              placeholder="e.g. Anxious about work, slept better than usual..."
              style={{
                width:"100%",minHeight:120,padding:"16px",borderRadius:"14px",
                border:"1.5px solid #e8f0e8",fontSize:"15px",lineHeight:1.6,
                fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",resize:"none",
                background:"white",outline:"none",boxSizing:"border-box"
              }}
            />
            <div style={{marginTop:"16px",padding:"14px 16px",borderRadius:"12px",background:"rgba(74,124,89,0.06)",border:"1px solid rgba(74,124,89,0.12)"}}>
              <div style={{display:"flex",gap:"12px",alignItems:"center"}}>
                <span style={{fontSize:"18px"}}>{MOODS[mood]?.emoji}</span>
                <div>
                  <div style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>{MOODS[mood]?.label} · {sleepOptions[sleep]}</div>
                  <div style={{fontSize:"12px",color:"#8aa88a"}}>Today's check-in summary</div>
                </div>
              </div>
            </div>
            <button onClick={()=>onFlow("home")} style={{
              width:"100%",marginTop:"16px",padding:"16px",borderRadius:"14px",border:"none",
              background:"linear-gradient(135deg,#4a7c59,#6fa67d)",
              color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"
            }}>Done ✓</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SESSION PREP ─────────────────────────────────────────────────────────────
function SessionPrep({ onFlow }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    { id:"well",  prompt:"What went well since your last session?",       placeholder:"Even small things count..." },
    { id:"hard",  prompt:"What was hard or felt like a setback?",         placeholder:"Be honest — this helps Dr. Rivera prepare..." },
    { id:"focus", prompt:"What do you most want to focus on today?",      placeholder:"One thing is enough..." },
  ];

  if (submitted) return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",padding:"24px"}}>
      <div style={{maxWidth:420,width:"100%",textAlign:"center"}}>
        <div style={{fontSize:"56px",marginBottom:"20px"}}>🌿</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 12px"}}>All set for today.</h2>
        <p style={{color:"#6a8a6a",fontSize:"15px",lineHeight:1.6,margin:"0 0 8px"}}>Dr. Rivera can see your prep notes. She'll review them before you start.</p>
        <p style={{color:"#8aa88a",fontSize:"13px",margin:"0 0 32px"}}>Session at <strong style={{color:"#4a7c59"}}>2:00 PM today</strong></p>
        <button style={{width:"100%",padding:"16px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",marginBottom:"12px"}}>Join session</button>
        <button onClick={()=>onFlow("home")} style={{width:"100%",padding:"14px",borderRadius:"14px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"14px"}}>Back to home</button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",paddingBottom:80}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <button onClick={()=>onFlow("home")} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer"}}>← Back</button>
        <div style={{fontSize:"13px",color:"#6fa67d",fontWeight:600}}>Today 2:00 PM</div>
      </div>

      <div style={{maxWidth:480,margin:"0 auto",padding:"8px 24px"}}>
        <div style={{marginBottom:"32px"}}>
          <div style={{fontSize:"12px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>Session prep</div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 8px"}}>Before you meet with Dr. Rivera</h2>
          <p style={{color:"#8aa88a",fontSize:"14px",margin:0}}>3 quick questions. Your answers go directly to her.</p>
        </div>

        {questions.map((q,i)=>(
          <div key={q.id} style={{marginBottom:"20px"}}>
            <div style={{display:"flex",gap:"10px",alignItems:"flex-start",marginBottom:"10px"}}>
              <div style={{width:24,height:24,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                <span style={{color:"white",fontSize:"11px",fontWeight:700}}>{i+1}</span>
              </div>
              <div style={{fontSize:"15px",fontWeight:600,color:"#1a2e1a",lineHeight:1.4}}>{q.prompt}</div>
            </div>
            <textarea
              value={answers[q.id]||""}
              onChange={e=>setAnswers(p=>({...p,[q.id]:e.target.value}))}
              placeholder={q.placeholder}
              style={{
                width:"100%",minHeight:88,padding:"14px 16px",borderRadius:"14px",
                border:"1.5px solid #e8f0e8",fontSize:"14px",lineHeight:1.6,
                fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",resize:"none",
                background:"white",outline:"none",boxSizing:"border-box"
              }}
            />
          </div>
        ))}

        <div style={{padding:"16px 20px",borderRadius:"14px",background:"linear-gradient(135deg,rgba(74,124,89,0.06),rgba(111,166,125,0.03))",border:"1px solid rgba(74,124,89,0.15)",marginBottom:"20px"}}>
          <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:"6px"}}>This week at a glance</div>
          <div style={{display:"flex",gap:"20px"}}>
            <div><div style={{fontSize:"11px",color:"#8aa88a"}}>Mood trend</div><div style={{display:"flex",gap:"4px",marginTop:"4px"}}>{WEEK_MOODS.slice(0,6).map((d,i)=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:d.mood?MOODS[d.mood].color:"#e0ece0"}}/>)}</div></div>
            <div><div style={{fontSize:"11px",color:"#8aa88a"}}>PHQ-9</div><div style={{fontSize:"16px",fontWeight:700,color:"#4a7c59",marginTop:"2px"}}>4</div></div>
            <div><div style={{fontSize:"11px",color:"#8aa88a"}}>Sleep avg</div><div style={{fontSize:"16px",fontWeight:700,color:"#4a6741",marginTop:"2px"}}>6.5h</div></div>
          </div>
        </div>

        <button
          onClick={()=>setSubmitted(true)}
          style={{
            width:"100%",padding:"16px",borderRadius:"14px",border:"none",
            background:"linear-gradient(135deg,#4a7c59,#6fa67d)",
            color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"
          }}>Send to Dr. Rivera →</button>
      </div>
    </div>
  );
}

// ─── EXERCISES ────────────────────────────────────────────────────────────────
function Exercises({ onFlow }) {
  const [active, setActive] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const phases = ["Inhale","Hold","Exhale","Hold"];

  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",paddingBottom:80}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        {active
          ? <button onClick={()=>{setActive(null);setPlaying(false);}} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer"}}>← Back</button>
          : <button onClick={()=>onFlow("home")} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer"}}>← Home</button>
        }
        <div style={{fontSize:"13px",color:"#6a8a6a",fontWeight:500}}>Exercises</div>
        <div style={{width:60}}/>
      </div>

      {!active ? (
        <div style={{maxWidth:480,margin:"0 auto",padding:"0 24px"}}>
          <div style={{marginBottom:"24px"}}>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"24px",color:"#1a2e1a",margin:"0 0 4px"}}>Your exercises</h2>
            <p style={{color:"#8aa88a",fontSize:"14px",margin:0}}>Assigned by Dr. Rivera + library</p>
          </div>

          <div style={{marginBottom:"8px",fontSize:"11px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>Assigned this week</div>
          {EXERCISES.filter(e=>e.assigned).map(ex=>(
            <div key={ex.id} onClick={()=>setActive(ex)} style={{
              background:"white",borderRadius:"18px",padding:"18px 20px",
              border:"1.5px solid rgba(74,124,89,0.2)",marginBottom:"10px",cursor:"pointer",
              display:"flex",gap:"14px",alignItems:"center"
            }}>
              <div style={{width:44,height:44,borderRadius:"14px",background:"rgba(74,124,89,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",color:"#4a7c59",fontWeight:700,flexShrink:0}}>{ex.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>{ex.title}</div>
                <div style={{fontSize:"12px",color:"#8aa88a",marginTop:"2px"}}>{ex.type} · {ex.duration}</div>
              </div>
              {ex.done
                ? <div style={{padding:"4px 10px",borderRadius:"8px",background:"rgba(74,124,89,0.1)",color:"#4a7c59",fontSize:"11px",fontWeight:700}}>Done ✓</div>
                : <div style={{padding:"6px 14px",borderRadius:"10px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontSize:"12px",fontWeight:700}}>Start</div>
              }
            </div>
          ))}

          <div style={{margin:"20px 0 8px",fontSize:"11px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>Library</div>
          {EXERCISES.filter(e=>!e.assigned).map(ex=>(
            <div key={ex.id} onClick={()=>setActive(ex)} style={{
              background:"white",borderRadius:"18px",padding:"18px 20px",
              border:"1px solid #e8f0e8",marginBottom:"10px",cursor:"pointer",
              display:"flex",gap:"14px",alignItems:"center"
            }}>
              <div style={{width:44,height:44,borderRadius:"14px",background:"#f5f7f5",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",color:"#8aa88a",fontWeight:700,flexShrink:0}}>{ex.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:"15px",fontWeight:600,color:"#1a2e1a"}}>{ex.title}</div>
                <div style={{fontSize:"12px",color:"#8aa88a",marginTop:"2px"}}>{ex.type} · {ex.duration}</div>
              </div>
              <span style={{color:"#c8d8c8",fontSize:"18px"}}>›</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{maxWidth:480,margin:"0 auto",padding:"0 24px"}}>
          {active.id===1 ? (
            // Box breathing interactive
            <div style={{textAlign:"center"}}>
              <div style={{marginBottom:"32px"}}>
                <div style={{fontSize:"12px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>Box Breathing · 4 min</div>
                <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 8px"}}>{active.title}</h2>
                <p style={{color:"#8aa88a",fontSize:"14px",margin:0,lineHeight:1.6}}>{active.desc}</p>
              </div>

              {/* Breathing circle */}
              <div style={{position:"relative",width:200,height:200,margin:"0 auto 32px",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{
                  width:playing?180:120,height:playing?180:120,borderRadius:"50%",
                  background:playing?"rgba(74,124,89,0.15)":"rgba(74,124,89,0.08)",
                  border:`3px solid ${playing?"#4a7c59":"#c8e0c8"}`,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  transition:"all 4s ease-in-out",
                  position:"absolute"
                }}>
                  <div style={{textAlign:"center"}}>
                    <div style={{fontSize:"22px",fontFamily:"'Fraunces',serif",color:"#1a2e1a",fontWeight:700}}>{playing?phases[phase%4]:"Ready"}</div>
                    <div style={{fontSize:"13px",color:"#8aa88a",marginTop:"4px"}}>4 counts</div>
                  </div>
                </div>
              </div>

              {!playing
                ? <button onClick={()=>{setPlaying(true);const t=setInterval(()=>setPhase(p=>p+1),4000);setTimeout(()=>{clearInterval(t);setPlaying(false);},16000);}} style={{padding:"16px 48px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"}}>Begin</button>
                : <div style={{fontSize:"14px",color:"#8aa88a"}}>Breathe with the circle...</div>
              }
            </div>
          ) : (
            <div>
              <div style={{marginBottom:"24px"}}>
                <div style={{fontSize:"12px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>{active.type} · {active.duration}</div>
                <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 12px"}}>{active.title}</h2>
                <p style={{color:"#6a8a6a",fontSize:"15px",lineHeight:1.65,margin:0}}>{active.desc}</p>
              </div>
              <div style={{background:"white",borderRadius:"18px",padding:"24px",border:"1px solid #e8f0e8",marginBottom:"16px"}}>
                <div style={{fontSize:"13px",color:"#8aa88a",marginBottom:"12px",fontWeight:600}}>Your response</div>
                <textarea placeholder="Write here..." style={{width:"100%",minHeight:120,padding:"12px",borderRadius:"10px",border:"1.5px solid #e8f0e8",fontSize:"14px",lineHeight:1.6,fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",resize:"none",outline:"none",boxSizing:"border-box"}}/>
              </div>
              <button style={{width:"100%",padding:"16px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"}}>Mark complete ✓</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── PROGRESS ─────────────────────────────────────────────────────────────────
function Progress({ onFlow }) {
  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",paddingBottom:80}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <button onClick={()=>onFlow("home")} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer"}}>← Home</button>
        <div style={{fontSize:"13px",color:"#6a8a6a",fontWeight:500}}>My progress</div>
        <div style={{width:60}}/>
      </div>

      <div style={{maxWidth:480,margin:"0 auto",padding:"0 24px",display:"flex",flexDirection:"column",gap:"16px"}}>

        {/* Progress narrative */}
        <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:"24px",padding:"28px",color:"white"}}>
          <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"12px"}}>Your story so far</div>
          <p style={{fontSize:"16px",lineHeight:1.7,color:"rgba(255,255,255,0.85)",margin:"0 0 16px"}}>
            Over the last <strong style={{color:"white"}}>13 weeks</strong>, your PHQ-9 has moved from <strong style={{color:"#e57373"}}>18 (severe)</strong> to <strong style={{color:"#81c784"}}>4 (minimal)</strong>. The biggest shift came in weeks 5–7, when you started the sleep routine we talked about.
          </p>
          <div style={{display:"flex",gap:"16px"}}>
            <div style={{flex:1}}>
              <Sparkline data={PHQ_TREND} color="#6fa67d" width={120} height={36} filled={true}/>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:"32px",fontFamily:"'Fraunces',serif",fontWeight:700,color:"#81c784"}}>−14</div>
              <div style={{fontSize:"12px",color:"rgba(255,255,255,0.5)"}}>points total</div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div style={{background:"white",borderRadius:"20px",padding:"24px",border:"1px solid #e8f0e8"}}>
          <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a",marginBottom:"16px"}}>Milestones</div>
          {[
            { label:"First minimal score",    week:"Week 11", emoji:"🌿", done:true  },
            { label:"3 weeks in minimal",      week:"This week",emoji:"⭐️",done:true  },
            { label:"Completed 8 exercises",   week:"Week 9",  emoji:"💪", done:true  },
            { label:"Discuss maintenance plan", week:"Upcoming",emoji:"🗓", done:false },
          ].map((m,i)=>(
            <div key={i} style={{display:"flex",gap:"12px",alignItems:"center",marginBottom:"12px"}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:m.done?"rgba(74,124,89,0.1)":"#f5f7f5",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",flexShrink:0}}>{m.emoji}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:"14px",fontWeight:m.done?600:400,color:m.done?"#1a2e1a":"#8aa88a"}}>{m.label}</div>
                <div style={{fontSize:"12px",color:"#8aa88a"}}>{m.week}</div>
              </div>
              {m.done && <span style={{color:"#4a7c59",fontSize:"16px"}}>✓</span>}
            </div>
          ))}
        </div>

        {/* Mood chart */}
        <div style={{background:"white",borderRadius:"20px",padding:"24px",border:"1px solid #e8f0e8"}}>
          <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a",marginBottom:"4px"}}>Mood this week</div>
          <div style={{fontSize:"12px",color:"#8aa88a",marginBottom:"16px"}}>Daily check-ins</div>
          <div style={{display:"flex",gap:"8px",alignItems:"flex-end",height:"80px"}}>
            {WEEK_MOODS.map((d,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                {d.mood!==null && <div style={{width:"100%",borderRadius:"4px 4px 0 0",height:`${(d.mood/4)*60}px`,background:MOODS[d.mood].color,opacity:0.8}}/>}
                {d.mood===null && <div style={{width:"100%",height:4,background:"#f0f4f0",borderRadius:"2px",marginBottom:0}}/>}
                <span style={{fontSize:"10px",color:"#8aa88a"}}>{d.day}</span>
              </div>
            ))}
          </div>
          <div style={{marginTop:"12px",display:"flex",gap:"12px",flexWrap:"wrap"}}>
            {MOODS.slice(2).map(m=>(
              <div key={m.label} style={{display:"flex",alignItems:"center",gap:"5px"}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:m.color}}/>
                <span style={{fontSize:"11px",color:"#8aa88a"}}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* PHQ scores */}
        <div style={{background:"white",borderRadius:"20px",padding:"24px",border:"1px solid #e8f0e8"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
            <div>
              <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a"}}>PHQ-9 scores</div>
              <div style={{fontSize:"12px",color:"#8aa88a"}}>13 weeks</div>
            </div>
            <div style={{padding:"4px 12px",borderRadius:"8px",background:"rgba(74,124,89,0.1)",color:"#4a7c59",fontSize:"12px",fontWeight:700}}>Minimal</div>
          </div>
          <div style={{display:"flex",alignItems:"flex-end",gap:"8px",height:"80px"}}>
            {PHQ_TREND.map((s,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"3px"}}>
                <div style={{width:"100%",borderRadius:"3px 3px 0 0",height:`${(s/27)*70}px`,background:s>=15?"#e57373":s>=10?"#ffb74d":s>=5?"#81c784":"#4a7c59"}}/>
                <span style={{fontSize:"9px",color:"#8aa88a"}}>{s}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
function Onboarding({ onFlow }) {
  const [step, setStep] = useState(0);
  const [vals, setVals] = useState({name:"",email:"",license:"",specialty:"",practice:""});

  const steps = [
    {
      title:"Welcome to Clearway.",
      sub:"Set up your practice in under 3 minutes.",
      emoji:"🌿",
      content:(
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {[{k:"name",label:"Full name",ph:"Dr. Alex Rivera"},{k:"email",label:"Work email",ph:"alex@practice.com"}].map(f=>(
            <div key={f.k}>
              <div style={{fontSize:"13px",color:"#4a6741",fontWeight:600,marginBottom:"6px"}}>{f.label}</div>
              <input value={vals[f.k]} onChange={e=>setVals(p=>({...p,[f.k]:e.target.value}))} placeholder={f.ph} style={{width:"100%",padding:"14px 16px",borderRadius:"12px",border:"1.5px solid #e8f0e8",fontSize:"15px",fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",outline:"none",boxSizing:"border-box"}}/>
            </div>
          ))}
        </div>
      )
    },
    {
      title:"Your practice",
      sub:"Tell us a bit about how you work.",
      emoji:"🏥",
      content:(
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {[
            {k:"license",label:"License type",ph:"LCSW, LPC, PhD..."},
            {k:"specialty",label:"Primary specialty",ph:"Anxiety & depression, trauma..."},
            {k:"practice",label:"Practice name",ph:"Riverside Therapy, solo..."},
          ].map(f=>(
            <div key={f.k}>
              <div style={{fontSize:"13px",color:"#4a6741",fontWeight:600,marginBottom:"6px"}}>{f.label}</div>
              <input value={vals[f.k]} onChange={e=>setVals(p=>({...p,[f.k]:e.target.value}))} placeholder={f.ph} style={{width:"100%",padding:"14px 16px",borderRadius:"12px",border:"1.5px solid #e8f0e8",fontSize:"15px",fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",outline:"none",boxSizing:"border-box"}}/>
            </div>
          ))}
        </div>
      )
    },
    {
      title:"A note on scope",
      sub:"Clearway is built for outpatient talk therapy.",
      emoji:"📋",
      content:(
        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          {[
            {label:"Mild to moderate depression & anxiety",ok:true},
            {label:"Outpatient individual therapy (weekly)",ok:true},
            {label:"PHQ-9 / GAD-7 measurement-based care",ok:true},
            {label:"Acute crisis or inpatient care",ok:false},
            {label:"Substance use disorder / residential",ok:false},
            {label:"Medication management (prescribers)",ok:false},
          ].map((item,i)=>(
            <div key={i} style={{display:"flex",gap:"10px",alignItems:"center",padding:"12px 14px",borderRadius:"12px",background:item.ok?"rgba(74,124,89,0.06)":"rgba(0,0,0,0.03)",border:`1px solid ${item.ok?"rgba(74,124,89,0.15)":"#f0f0f0"}`}}>
              <span style={{color:item.ok?"#4a7c59":"#ccc",fontSize:"16px"}}>{item.ok?"✓":"×"}</span>
              <span style={{fontSize:"14px",color:item.ok?"#1a2e1a":"#aaa",fontWeight:item.ok?500:400}}>{item.label}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title:"You're all set.",
      sub:"Invite your first patient to get started.",
      emoji:"🎉",
      content:(
        <div>
          <div style={{background:"white",borderRadius:"16px",padding:"20px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
            <div style={{fontSize:"13px",color:"#8aa88a",marginBottom:"8px",fontWeight:600}}>Invite by email</div>
            <div style={{display:"flex",gap:"8px"}}>
              <input placeholder="patient@email.com" style={{flex:1,padding:"12px 14px",borderRadius:"10px",border:"1.5px solid #e8f0e8",fontSize:"14px",fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",outline:"none"}}/>
              <button style={{padding:"12px 18px",borderRadius:"10px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",border:"none",fontSize:"13px",cursor:"pointer",fontWeight:600}}>Send</button>
            </div>
          </div>
          <div style={{display:"flex",gap:"10px"}}>
            {[{icon:"📋",label:"PHQ-9 auto-enabled"},{icon:"💬",label:"Messaging ready"},{icon:"📅",label:"Calendar synced"}].map(f=>(
              <div key={f.label} style={{flex:1,padding:"12px",borderRadius:"12px",background:"rgba(74,124,89,0.06)",textAlign:"center"}}>
                <div style={{fontSize:"20px",marginBottom:"4px"}}>{f.icon}</div>
                <div style={{fontSize:"11px",color:"#4a6741",fontWeight:600,lineHeight:1.3}}>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  const s = steps[step];

  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px"}}>
      <div style={{maxWidth:440,width:"100%"}}>
        {/* Progress */}
        <div style={{display:"flex",gap:"6px",marginBottom:"32px"}}>
          {steps.map((_,i)=>(
            <div key={i} style={{flex:1,height:4,borderRadius:"2px",background:i<=step?"#4a7c59":"#d4e4d4",transition:"background 0.3s"}}/>
          ))}
        </div>

        <div style={{fontSize:"32px",marginBottom:"16px"}}>{s.emoji}</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 8px"}}>{s.title}</h2>
        <p style={{color:"#8aa88a",fontSize:"15px",margin:"0 0 28px",lineHeight:1.5}}>{s.sub}</p>

        {s.content}

        <div style={{display:"flex",gap:"10px",marginTop:"24px"}}>
          {step>0 && <button onClick={()=>setStep(s=>s-1)} style={{padding:"14px 24px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"14px"}}>Back</button>}
          <button
            onClick={()=>step<steps.length-1?setStep(s=>s+1):onFlow("provider")}
            style={{flex:1,padding:"16px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"}}
          >{step===steps.length-1?"Go to dashboard →":"Continue"}</button>
        </div>

        {step===0 && <div style={{textAlign:"center",marginTop:"16px",fontSize:"13px",color:"#8aa88a"}}>Already have an account? <span style={{color:"#4a7c59",fontWeight:600,cursor:"pointer"}}>Sign in</span></div>}
      </div>
    </div>
  );
}

// ─── PROVIDER DASHBOARD (simplified shell) ────────────────────────────────────
function ProviderDash({ onFlow }) {
  return (
    <div style={{minHeight:"100vh",background:"#f5f7f5",fontFamily:"'DM Sans',sans-serif",display:"flex"}}>
      <div style={{width:220,background:"#1a2e1a",padding:"24px 12px",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"0 10px 24px",marginBottom:"8px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <div style={{width:28,height:28,borderRadius:"8px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"white",fontSize:"12px",fontWeight:700}}>C</span></div>
            <span style={{color:"white",fontFamily:"'Fraunces',serif",fontSize:"16px",fontWeight:700}}>Clearway</span>
          </div>
        </div>
        {["◉ Overview","◈ Patients","◆ Schedule","◇ Outcomes","✦ Messages"].map((l,i)=>(
          <div key={i} style={{padding:"10px 12px",borderRadius:"10px",marginBottom:"2px",color:i===0?"#a5d6a7":"rgba(255,255,255,0.45)",fontSize:"13px",fontWeight:i===0?600:400,background:i===0?"rgba(111,166,125,0.2)":"transparent",cursor:"pointer"}}>{l}</div>
        ))}
        <div style={{flex:1}}/>
        <button onClick={()=>onFlow("landing")} style={{width:"100%",padding:"8px",borderRadius:"8px",background:"transparent",border:"1px solid rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.35)",fontSize:"11px",cursor:"pointer"}}>← Home</button>
      </div>
      <div style={{flex:1,padding:"32px",overflow:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"28px"}}>
          <div>
            <h1 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:0}}>Good afternoon, Dr. Rivera</h1>
            <p style={{color:"#6a8a6a",margin:"4px 0 0",fontSize:"14px"}}>Wednesday, March 11 · 2 sessions today</p>
          </div>
          <button style={{padding:"10px 20px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:600,cursor:"pointer",fontSize:"13px"}}>+ New patient</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"14px",marginBottom:"20px"}}>
          {[{l:"Active patients",v:"24",d:"↓ improving"},{l:"Avg PHQ-9",v:"8.2",d:"panel"},{l:"Forms completed",v:"91%",d:"this week"},{l:"Today",v:"2",d:"sessions"}].map(s=>(
            <div key={s.l} style={{background:"white",borderRadius:"14px",padding:"18px",border:"1px solid #e8f0e8"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"6px"}}>{s.l}</div>
              <div style={{fontSize:"26px",fontFamily:"'Fraunces',serif",color:"#1a2e1a",fontWeight:700,lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"11px",color:"#6fa67d",marginTop:"4px"}}>{s.d}</div>
            </div>
          ))}
        </div>
        <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:"18px",padding:"22px",marginBottom:"20px"}}>
          <div style={{fontSize:"10px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"6px"}}>✦ AI Session Prep · 2:00 PM</div>
          <div style={{fontFamily:"'Fraunces',serif",color:"white",fontSize:"18px",marginBottom:"6px"}}>Marcus Webb</div>
          <div style={{color:"rgba(255,255,255,0.65)",fontSize:"13px",lineHeight:1.6}}>PHQ-9 is <strong style={{color:"#81c784"}}>4 (minimal)</strong> — down from 18. GAD-7 at <strong style={{color:"#81c784"}}>3</strong>. Consider discussing maintenance phase today.</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
          {[{name:"Marcus Webb",phq:4,next:"Today 2:00 PM",initials:"MW"},{name:"Sara Lim",phq:16,next:"Today 4:00 PM",initials:"SL",alert:true},{name:"Priya Nair",phq:12,next:"Thu 10:00 AM",initials:"PN"},{name:"Devon Cole",phq:7,next:"Fri 3:30 PM",initials:"DC"}].map(p=>(
            <div key={p.name} style={{background:"white",borderRadius:"14px",padding:"16px",border:`1.5px solid ${p.alert?"rgba(229,115,115,0.3)":"#e8f0e8"}`,display:"flex",gap:"10px",alignItems:"center",cursor:"pointer"}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:p.alert?"linear-gradient(135deg,#e57373,#ef9a9a)":"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"white",fontSize:"12px",fontWeight:700}}>{p.initials}</span>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>{p.name}</div>
                <div style={{fontSize:"11px",color:"#8aa88a"}}>{p.next}</div>
              </div>
              <div style={{fontSize:"13px",fontWeight:700,color:p.phq>=15?"#e57373":p.phq>=10?"#ffb74d":"#4a7c59"}}>PHQ {p.phq}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LANDING ──────────────────────────────────────────────────────────────────

function Landing({ onFlow }) {
  const [faq, setFaq] = useState(null);
  const [billingAnnual, setBillingAnnual] = useState(false);

  const faqs = [
    { q:"Is Clearway really free?", a:"Yes. Up to 25 active patients, forever. No credit card required to start. We grow when you grow." },
    { q:"Is it HIPAA compliant?", a:"Yes. Clearway is HIPAA-compliant with a signed BAA available on all plans. All data is encrypted at rest and in transit." },
    { q:"What happens when I hit 25 patients?", a:"We'll notify you when you're approaching the limit. Upgrading to Growth takes 30 seconds and unlocks unlimited patients instantly." },
    { q:"Who is Clearway built for?", a:"Licensed outpatient therapists — LCSWs, LPCs, psychologists — doing weekly individual talk therapy for mild to moderate depression and anxiety. We're not built for acute care, SUD, or psychiatric prescribing." },
    { q:"Can my patients use it too?", a:"Yes — that's the point. Patients get their own companion experience: daily check-ins, between-session exercises, progress tracking, and session prep. It connects directly to your dashboard." },
    { q:"How is Clearway different from TherapyNotes or SimplePractice?", a:"Those are documentation tools that happen to have patient portals. Clearway is a patient engagement platform that happens to have clinical tools. The patient experience is the product, not an afterthought." },
  ];

  return (
    <div style={{background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;1,9..144,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{margin:0;}
        .nav-link{font-size:14px;color:#4a6741;cursor:pointer;font-weight:500;transition:color 0.2s;}
        .nav-link:hover{color:#1a2e1a;}
        .hover-lift{transition:transform 0.2s,box-shadow 0.2s;}
        .hover-lift:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(26,46,26,0.12);}
        .faq-item{border-bottom:1px solid #e8f0e8;overflow:hidden;}
        .pill-tag{display:inline-flex;align-items:center;gap:6px;background:rgba(74,124,89,0.1);border:1px solid rgba(74,124,89,0.2);borderRadius:20px;padding:5px 14px;fontSize:13px;color:#4a7c59;fontWeight:600;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
        @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.5;}}
        .animate-1{animation:fadeUp 0.6s ease both;}
        .animate-2{animation:fadeUp 0.6s 0.1s ease both;}
        .animate-3{animation:fadeUp 0.6s 0.2s ease both;}
        .animate-4{animation:fadeUp 0.6s 0.3s ease both;}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 48px",background:"rgba(240,244,240,0.85)",backdropFilter:"blur(16px)",position:"sticky",top:0,zIndex:100,borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <div style={{width:34,height:34,borderRadius:"10px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(74,124,89,0.3)"}}>
            <span style={{color:"white",fontSize:"15px",fontWeight:700,fontFamily:"'Fraunces',serif"}}>C</span>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:"20px",fontWeight:700,color:"#1a2e1a",letterSpacing:"-0.3px"}}>Clearway</span>
        </div>
        <div style={{display:"flex",gap:"32px",alignItems:"center"}}>
          {["Product","Pricing","For Patients","For Teams"].map(l=>(
            <span key={l} className="nav-link">{l}</span>
          ))}
        </div>
        <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
          <button style={{padding:"9px 20px",borderRadius:"10px",border:"none",background:"transparent",color:"#4a6741",fontWeight:600,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Sign in</button>
          <button onClick={()=>onFlow("onboarding")} style={{padding:"10px 22px",borderRadius:"10px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:600,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif",boxShadow:"0 4px 14px rgba(26,46,26,0.25)"}}>Start free →</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{maxWidth:1100,margin:"0 auto",padding:"100px 48px 80px",textAlign:"center"}}>
        <div className="animate-1" style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(74,124,89,0.08)",border:"1px solid rgba(74,124,89,0.2)",borderRadius:"20px",padding:"6px 16px",marginBottom:"32px"}}>
          <span style={{width:7,height:7,borderRadius:"50%",background:"#4a7c59",display:"inline-block",animation:"pulse 2s infinite"}}/>
          <span style={{fontSize:"13px",color:"#4a7c59",fontWeight:600}}>Free for solo practitioners · No credit card required</span>
        </div>

        <h1 className="animate-2" style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(48px,6.5vw,80px)",color:"#1a2e1a",lineHeight:1.05,fontWeight:700,letterSpacing:"-1.5px",marginBottom:"28px",maxWidth:900,margin:"0 auto 28px"}}>
          The therapy platform<br/>
          <span style={{color:"#4a7c59",fontStyle:"italic"}}>patients actually open.</span>
        </h1>

        <p className="animate-3" style={{fontSize:"20px",color:"#5a7a5a",lineHeight:1.7,maxWidth:580,margin:"0 auto 44px",fontWeight:400}}>
          Self-serve practice management for outpatient therapists. PHQ-9 outcomes, AI session prep, and a patient experience as good as Headspace — free to start.
        </p>

        <div className="animate-4" style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap",marginBottom:"56px"}}>
          <button onClick={()=>onFlow("onboarding")} style={{padding:"16px 36px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif",boxShadow:"0 10px 36px rgba(26,46,26,0.28)",letterSpacing:"-0.2px"}}>
            Start free — no card needed
          </button>
          <button onClick={()=>onFlow("provider")} style={{padding:"16px 36px",borderRadius:"12px",border:"1.5px solid #b8d0b8",background:"white",color:"#1a2e1a",fontWeight:600,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif"}}>
            See the dashboard →
          </button>
        </div>

        {/* Social proof bar */}
        <div style={{display:"flex",gap:"32px",justifyContent:"center",alignItems:"center",flexWrap:"wrap"}}>
          {[
            {val:"10,000+",label:"therapists on waitlist"},
            {val:"PHQ-9",label:"auto-scored every session"},
            {val:"3 min",label:"to set up your practice"},
            {val:"HIPAA",label:"compliant, BAA included"},
          ].map((s,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <div style={{fontSize:"20px",fontFamily:"'Fraunces',serif",fontWeight:700,color:"#1a2e1a"}}>{s.val}</div>
              <div style={{fontSize:"12px",color:"#8aa88a",marginTop:"2px",fontWeight:500}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ── */}
      <section style={{maxWidth:1100,margin:"0 auto",padding:"0 48px 100px"}}>
        <div style={{borderRadius:"24px",overflow:"hidden",border:"1px solid rgba(26,46,26,0.12)",boxShadow:"0 40px 100px rgba(26,46,26,0.15)",background:"#1a2e1a",position:"relative"}}>
          {/* Browser chrome */}
          <div style={{padding:"14px 20px",background:"rgba(26,46,26,0.8)",display:"flex",alignItems:"center",gap:"12px",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
            <div style={{display:"flex",gap:"7px"}}>
              {["#ff5f56","#ffbd2e","#27c93f"].map(c=><div key={c} style={{width:13,height:13,borderRadius:"50%",background:c}}/>)}
            </div>
            <div style={{flex:1,background:"rgba(255,255,255,0.07)",borderRadius:"8px",padding:"5px 14px",fontSize:"12px",color:"rgba(255,255,255,0.35)",maxWidth:320,margin:"0 auto"}}>app.clearway.health/dashboard</div>
          </div>
          {/* Dashboard content */}
          <div style={{padding:"28px 32px",display:"grid",gridTemplateColumns:"200px 1fr",gap:"24px",minHeight:340}}>
            {/* Sidebar */}
            <div>
              <div style={{fontSize:"10px",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"1px",marginBottom:"16px",fontWeight:600}}>Navigation</div>
              {[{icon:"◉",label:"Overview",active:true},{icon:"◈",label:"Patients"},{icon:"◆",label:"Schedule"},{icon:"◇",label:"Outcomes"},{icon:"✦",label:"Messages"}].map(item=>(
                <div key={item.label} style={{display:"flex",alignItems:"center",gap:"10px",padding:"9px 12px",borderRadius:"10px",marginBottom:"3px",background:item.active?"rgba(111,166,125,0.2)":"transparent"}}>
                  <span style={{fontSize:"12px",color:item.active?"#6fa67d":"rgba(255,255,255,0.3)"}}>{item.icon}</span>
                  <span style={{fontSize:"13px",fontWeight:item.active?600:400,color:item.active?"#a5d6a7":"rgba(255,255,255,0.4)"}}>{item.label}</span>
                </div>
              ))}
            </div>
            {/* Main */}
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px",marginBottom:"20px"}}>
                {[{l:"Active patients",v:"24",c:"#6fa67d"},{l:"Avg PHQ-9",v:"8.2",c:"#81c784"},{l:"Forms completed",v:"91%",c:"#a5d6a7"},{l:"Sessions today",v:"2",c:"#6fa67d"}].map(s=>(
                  <div key={s.l} style={{background:"rgba(255,255,255,0.05)",borderRadius:"14px",padding:"16px"}}>
                    <div style={{fontSize:"10px",color:"rgba(255,255,255,0.4)",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"0.5px",fontWeight:600}}>{s.l}</div>
                    <div style={{fontSize:"28px",fontFamily:"'Fraunces',serif",color:"white",fontWeight:700,lineHeight:1}}>{s.v}</div>
                    <div style={{fontSize:"11px",color:s.c,marginTop:"6px"}}>↓ improving</div>
                  </div>
                ))}
              </div>
              {/* AI prep card */}
              <div style={{background:"rgba(255,255,255,0.05)",borderRadius:"16px",padding:"20px",border:"1px solid rgba(111,166,125,0.2)"}}>
                <div style={{fontSize:"10px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"10px"}}>✦ AI Session Prep · 2:00 PM today</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div>
                    <div style={{fontFamily:"'Fraunces',serif",color:"white",fontSize:"18px",marginBottom:"6px"}}>Marcus Webb</div>
                    <div style={{color:"rgba(255,255,255,0.55)",fontSize:"13px",lineHeight:1.6,maxWidth:420}}>PHQ-9 is <strong style={{color:"#81c784"}}>4 (minimal)</strong> — down from 18 at intake. Consider discussing maintenance phase and session frequency reduction today.</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0,paddingLeft:16}}>
                    <div style={{fontSize:"11px",color:"rgba(255,255,255,0.3)",marginBottom:"6px"}}>13-week trend</div>
                    <Sparkline data={PHQ_TREND} color="#6fa67d" width={100} height={36} filled={true}/>
                    <div style={{fontSize:"11px",color:"#6fa67d",marginTop:"4px",fontWeight:600}}>18 → 4 ↓</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PATIENT VS PROVIDER SPLIT ── */}
      <section style={{background:"white",padding:"100px 48px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"64px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"14px"}}>Two experiences. One platform.</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(36px,4vw,52px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",lineHeight:1.1}}>Built for the relationship,<br/>not just the record.</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
            {/* Provider side */}
            <div style={{background:"#1a2e1a",borderRadius:"24px",padding:"40px",color:"white"}}>
              <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"20px"}}>For Providers</div>
              <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",fontWeight:700,marginBottom:"16px",lineHeight:1.2}}>Precision clinical tools.<br/>Zero admin drag.</h3>
              <p style={{color:"rgba(255,255,255,0.6)",fontSize:"15px",lineHeight:1.7,marginBottom:"32px"}}>PHQ-9 and GAD-7 scored before you walk in the room. AI-drafted session notes. A patient panel that shows you exactly who needs attention today.</p>
              <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
                {[
                  {icon:"◇",label:"PHQ-9 & GAD-7 auto-scored before every session"},
                  {icon:"✦",label:"AI session prep cards with clinical context"},
                  {icon:"◈",label:"Patient panel with severity indicators"},
                  {icon:"◆",label:"Outcome trends that look like Robinhood, not Epic"},
                ].map((f,i)=>(
                  <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start"}}>
                    <div style={{width:32,height:32,borderRadius:"10px",background:"rgba(111,166,125,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"14px",color:"#6fa67d"}}>{f.icon}</div>
                    <span style={{fontSize:"14px",color:"rgba(255,255,255,0.75)",lineHeight:1.5,paddingTop:6}}>{f.label}</span>
                  </div>
                ))}
              </div>
              <button onClick={()=>onFlow("provider")} style={{marginTop:"32px",padding:"13px 24px",borderRadius:"12px",border:"1px solid rgba(111,166,125,0.4)",background:"rgba(111,166,125,0.1)",color:"#a5d6a7",fontSize:"14px",cursor:"pointer",fontWeight:600,fontFamily:"'DM Sans',sans-serif"}}>See provider dashboard →</button>
            </div>
            {/* Patient side */}
            <div style={{background:"linear-gradient(135deg,rgba(74,124,89,0.06),rgba(111,166,125,0.04))",borderRadius:"24px",padding:"40px",border:"1.5px solid rgba(74,124,89,0.18)"}}>
              <div style={{fontSize:"11px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"20px"}}>For Patients</div>
              <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",fontWeight:700,color:"#1a2e1a",marginBottom:"16px",lineHeight:1.2}}>A wellness companion<br/>between sessions.</h3>
              <p style={{color:"#5a7a5a",fontSize:"15px",lineHeight:1.7,marginBottom:"32px"}}>Daily mood check-ins. Breathing exercises. Progress milestones that feel like achievements, not clinical data. Patients open it — because it feels like Headspace, not a hospital portal.</p>
              <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
                {[
                  {emoji:"🌤",label:"Daily check-ins — mood, sleep, one note"},
                  {emoji:"🔥",label:"Streaks and progress milestones"},
                  {emoji:"◈",label:"Assigned exercises from your therapist"},
                  {emoji:"🗓",label:"Session prep — 3 questions before every appointment"},
                ].map((f,i)=>(
                  <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start"}}>
                    <div style={{width:32,height:32,borderRadius:"10px",background:"rgba(74,124,89,0.1)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"15px"}}>{f.emoji}</div>
                    <span style={{fontSize:"14px",color:"#4a6741",lineHeight:1.5,paddingTop:6}}>{f.label}</span>
                  </div>
                ))}
              </div>
              <button onClick={()=>onFlow("home")} style={{marginTop:"32px",padding:"13px 24px",borderRadius:"12px",border:"1.5px solid rgba(74,124,89,0.3)",background:"white",color:"#4a7c59",fontSize:"14px",cursor:"pointer",fontWeight:600,fontFamily:"'DM Sans',sans-serif"}}>See patient experience →</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{padding:"100px 48px",background:"#f0f4f0"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"64px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"14px"}}>How it works</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(36px,4vw,52px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px"}}>Set up in 3 minutes.<br/>See results in 3 sessions.</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"20px"}}>
            {[
              {step:"01",title:"Create your account",desc:"Name, license type, practice name. No credit card, no sales call, no implementation doc.",icon:"🌿"},
              {step:"02",title:"Invite your first patient",desc:"They get a link, create their account in 60 seconds, and complete intake forms automatically.",icon:"📩"},
              {step:"03",title:"Run your first session",desc:"PHQ-9 arrives pre-scored. AI prep card is ready. You walk in knowing exactly where they are.",icon:"◇"},
              {step:"04",title:"Watch the data build",desc:"Session over session, the outcome charts fill in. You have proof your work is working.",icon:"📈"},
            ].map((s,i)=>(
              <div key={i} className="hover-lift" style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:20,right:20,fontSize:"11px",fontFamily:"'Fraunces',serif",color:"#c8dcc8",fontWeight:700,fontSize:"32px"}}>{s.step}</div>
                <div style={{fontSize:"28px",marginBottom:"16px"}}>{s.icon}</div>
                <div style={{fontSize:"16px",fontWeight:700,color:"#1a2e1a",marginBottom:"10px",fontFamily:"'Fraunces',serif"}}>{s.title}</div>
                <div style={{fontSize:"14px",color:"#6a8a6a",lineHeight:1.6}}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section style={{background:"white",padding:"100px 48px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"64px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"14px"}}>What therapists are saying</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,4vw,48px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px"}}>Finally built for the<br/>therapist, not the hospital.</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px",marginBottom:"48px"}}>
            {[
              {quote:"I've tried SimplePractice, TherapyNotes, Jane. None of them have a patient side that patients actually use. My clients open Clearway every day.",name:"Dr. Aisha Kamara",role:"LCSW, Private Practice · Atlanta",initials:"AK"},
              {quote:"The AI prep card alone is worth it. I open my dashboard at 1:55 and I know exactly what Marcus needs to talk about today. That used to take me 10 minutes.",name:"Dr. Elena Rivera",role:"PhD, Outpatient Therapy · San Francisco",initials:"ER"},
              {quote:"I showed my PHQ-9 charts to my supervisor and she asked what platform I was using. Three people from our group practice signed up the next day.",name:"James Whitfield",role:"LPC, Group Practice · Chicago",initials:"JW"},
              {quote:"My anxiety patients love the between-session check-ins. It keeps the work alive between appointments. The streak feature is surprisingly motivating.",name:"Dr. Priya Mehta",role:"Psychologist, Solo Practice · Boston",initials:"PM"},
              {quote:"Setup took 4 minutes. My first patient completed their PHQ-9 before I even finished my coffee. This is what practice management should feel like.",name:"Sarah Okonkwo",role:"LCSW, Telehealth Practice · Austin",initials:"SO"},
              {quote:"The session prep flow is the feature nobody else has. Patients answer 3 questions before we meet. No more spending the first 8 minutes just catching up.",name:"Dr. Marcus Chen",role:"PhD, CBT Specialist · New York",initials:"MC"},
            ].map((t,i)=>(
              <div key={i} className="hover-lift" style={{background:"#f5faf5",borderRadius:"20px",padding:"28px",border:"1px solid #e0ece0"}}>
                <div style={{fontSize:"28px",color:"#c8dcc8",fontFamily:"Georgia,serif",lineHeight:1,marginBottom:"12px"}}>"</div>
                <p style={{fontSize:"14px",color:"#4a6741",lineHeight:1.7,marginBottom:"20px",fontStyle:"italic"}}>{t.quote}</p>
                <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span style={{color:"white",fontSize:"12px",fontWeight:700}}>{t.initials}</span>
                  </div>
                  <div>
                    <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a"}}>{t.name}</div>
                    <div style={{fontSize:"11px",color:"#8aa88a"}}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Logos */}
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:"12px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"24px"}}>Trusted by practitioners at</div>
            <div style={{display:"flex",gap:"40px",justifyContent:"center",alignItems:"center",flexWrap:"wrap",opacity:0.4}}>
              {["Columbia University","UCSF","Mass General","Northwestern","Johns Hopkins"].map(org=>(
                <span key={org} style={{fontSize:"14px",fontWeight:700,color:"#2d4a2d",letterSpacing:"-0.3px"}}>{org}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section style={{background:"#f0f4f0",padding:"100px 48px"}} id="pricing">
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"48px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"14px"}}>Pricing</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(36px,4vw,52px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"20px"}}>Start free.<br/>Upgrade when you grow.</h2>
            {/* Billing toggle */}
            <div style={{display:"inline-flex",alignItems:"center",gap:"12px",background:"white",borderRadius:"12px",padding:"6px 8px",border:"1px solid #e0ece0"}}>
              <span onClick={()=>setBillingAnnual(false)} style={{padding:"7px 16px",borderRadius:"9px",fontSize:"13px",fontWeight:600,cursor:"pointer",background:!billingAnnual?"linear-gradient(135deg,#1a2e1a,#4a7c59)":"transparent",color:!billingAnnual?"white":"#8aa88a",transition:"all 0.2s"}}>Monthly</span>
              <span onClick={()=>setBillingAnnual(true)} style={{padding:"7px 16px",borderRadius:"9px",fontSize:"13px",fontWeight:600,cursor:"pointer",background:billingAnnual?"linear-gradient(135deg,#1a2e1a,#4a7c59)":"transparent",color:billingAnnual?"white":"#8aa88a",transition:"all 0.2s",display:"flex",alignItems:"center",gap:"8px"}}>
                Annual
                {billingAnnual&&<span style={{background:"rgba(255,183,74,0.3)",color:"#b87a00",padding:"2px 8px",borderRadius:"6px",fontSize:"11px",fontWeight:700}}>Save 20%</span>}
                {!billingAnnual&&<span style={{background:"rgba(255,183,74,0.15)",color:"#b87a00",padding:"2px 8px",borderRadius:"6px",fontSize:"11px",fontWeight:600}}>Save 20%</span>}
              </span>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"20px",alignItems:"start"}}>
            {[
              {
                name:"Free",price:"$0",sub:"forever",cta:"Start now",ctaStyle:"outline",
                tag:null,
                desc:"For therapists just getting started.",
                features:["Up to 25 active patients","Scheduling + HIPAA telehealth","PHQ-9 & GAD-7 auto-scored","Secure in-app messaging","AI session prep cards","Patient companion app","30 SMS reminders / patient / month"],
                highlight:false
              },
              {
                name:"Growth",price:billingAnnual?"$39":"$49",sub:"/month",cta:"Start free trial",ctaStyle:"filled",
                tag:"Most popular",
                desc:"For practices ready to scale.",
                features:["Unlimited active patients","AI-drafted clinical notes","Unlimited SMS reminders","Custom intake forms","Full outcomes dashboard","Compliance reporting (HEDIS)","Priority support"],
                highlight:true
              },
              {
                name:"Team",price:billingAnnual?"$119":"$149",sub:"/month + $45/seat",cta:"Contact us",ctaStyle:"outline-dark",
                tag:null,
                desc:"For group practices and clinics.",
                features:["Everything in Growth","Multi-provider panel view","Supervisor dashboards","Billing + insurance claims","Role-based permissions","API access","White-label option"],
                highlight:false
              },
            ].map(p=>(
              <div key={p.name} style={{borderRadius:"24px",padding:"36px",background:p.highlight?"linear-gradient(145deg,#1a2e1a,#2d4a2d)":"white",border:p.highlight?"none":"1.5px solid #d8e8d8",boxShadow:p.highlight?"0 20px 60px rgba(26,46,26,0.25)":"0 2px 12px rgba(0,0,0,0.04)",transform:p.highlight?"scale(1.02)":"none",position:"relative"}}>
                {p.tag&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:"#ffb74d",color:"#7a4000",padding:"4px 16px",borderRadius:"12px",fontSize:"11px",fontWeight:700,whiteSpace:"nowrap"}}>{p.tag}</div>}
                <div style={{fontSize:"12px",fontWeight:700,color:p.highlight?"rgba(255,255,255,0.5)":"#8aa88a",textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"8px"}}>{p.name}</div>
                <div style={{display:"flex",alignItems:"baseline",gap:"4px",marginBottom:"4px"}}>
                  <span style={{fontSize:"48px",fontFamily:"'Fraunces',serif",fontWeight:700,color:p.highlight?"white":"#1a2e1a",letterSpacing:"-2px",lineHeight:1}}>{p.price}</span>
                  <span style={{fontSize:"14px",color:p.highlight?"rgba(255,255,255,0.5)":"#8aa88a"}}>{p.sub}</span>
                </div>
                <div style={{fontSize:"13px",color:p.highlight?"rgba(255,255,255,0.5)":"#8aa88a",marginBottom:"24px"}}>{p.desc}</div>
                <div style={{height:"1px",background:p.highlight?"rgba(255,255,255,0.1)":"#e8f0e8",marginBottom:"24px"}}/>
                {p.features.map(f=>(
                  <div key={f} style={{display:"flex",gap:"10px",marginBottom:"12px",alignItems:"flex-start"}}>
                    <span style={{color:p.highlight?"#6fa67d":"#4a7c59",fontSize:"14px",marginTop:"1px",flexShrink:0}}>✓</span>
                    <span style={{fontSize:"14px",color:p.highlight?"rgba(255,255,255,0.8)":"#4a6741",lineHeight:1.4}}>{f}</span>
                  </div>
                ))}
                <button onClick={()=>onFlow(p.name==="Team"?"landing":"onboarding")} style={{
                  width:"100%",marginTop:"24px",padding:"14px",borderRadius:"12px",
                  border:p.ctaStyle==="outline"?"1.5px solid #4a7c59":p.ctaStyle==="outline-dark"?"1.5px solid #d8e8d8":"none",
                  background:p.ctaStyle==="filled"?"rgba(255,255,255,0.15)":"transparent",
                  color:p.ctaStyle==="outline"?"#4a7c59":p.ctaStyle==="outline-dark"?"#4a6741":"white",
                  fontWeight:700,cursor:"pointer",fontSize:"15px",fontFamily:"'DM Sans',sans-serif",
                  transition:"all 0.2s"
                }}>{p.cta}</button>
              </div>
            ))}
          </div>

          <div style={{textAlign:"center",marginTop:"40px",fontSize:"13px",color:"#8aa88a"}}>
            All plans include a HIPAA BAA · No setup fees · Cancel anytime
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{background:"white",padding:"100px 48px"}}>
        <div style={{maxWidth:740,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"64px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"14px"}}>FAQ</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,4vw,48px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px"}}>Common questions.</h2>
          </div>
          {faqs.map((f,i)=>(
            <div key={i} className="faq-item">
              <div onClick={()=>setFaq(faq===i?null:i)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"22px 0",cursor:"pointer"}}>
                <span style={{fontSize:"16px",fontWeight:600,color:"#1a2e1a",lineHeight:1.4,paddingRight:24}}>{f.q}</span>
                <span style={{fontSize:"20px",color:"#4a7c59",flexShrink:0,fontWeight:300,transition:"transform 0.2s",transform:faq===i?"rotate(45deg)":"none"}}>+</span>
              </div>
              {faq===i&&(
                <div style={{paddingBottom:22,fontSize:"15px",color:"#5a7a5a",lineHeight:1.7}}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{background:"#1a2e1a",padding:"100px 48px"}}>
        <div style={{maxWidth:760,margin:"0 auto",textAlign:"center"}}>
          <div style={{fontSize:"12px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"20px"}}>Ready to start?</div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(36px,5vw,60px)",color:"white",fontWeight:700,letterSpacing:"-1px",marginBottom:"20px",lineHeight:1.1}}>
            Your practice, set up<br/>
            <span style={{color:"#6fa67d",fontStyle:"italic"}}>in under 3 minutes.</span>
          </h2>
          <p style={{fontSize:"18px",color:"rgba(255,255,255,0.55)",lineHeight:1.7,maxWidth:520,margin:"0 auto 44px"}}>
            Free forever for up to 10 patients. No credit card, no sales call, no implementation doc.
          </p>
          <div style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap"}}>
            <button onClick={()=>onFlow("onboarding")} style={{padding:"16px 40px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif",boxShadow:"0 8px 32px rgba(74,124,89,0.35)"}}>
              Start free — no card needed
            </button>
            <button onClick={()=>onFlow("provider")} style={{padding:"16px 40px",borderRadius:"12px",border:"1px solid rgba(255,255,255,0.15)",background:"transparent",color:"rgba(255,255,255,0.7)",fontWeight:600,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif"}}>
              See the demo first
            </button>
          </div>
          <div style={{marginTop:"32px",fontSize:"13px",color:"rgba(255,255,255,0.3)"}}>
            For outpatient talk therapy · Mild to moderate depression & anxiety · Not for acute or crisis care
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{background:"#1a2e1a",padding:"48px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"20px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <div style={{width:28,height:28,borderRadius:"8px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"white",fontSize:"12px",fontWeight:700,fontFamily:"'Fraunces',serif"}}>C</span>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:"16px",fontWeight:700,color:"rgba(255,255,255,0.6)"}}>Clearway</span>
        </div>
        <div style={{display:"flex",gap:"28px"}}>
          {["Privacy","Terms","HIPAA","Security"].map(l=>(
            <span key={l} style={{fontSize:"13px",color:"rgba(255,255,255,0.3)",cursor:"pointer"}}>{l}</span>
          ))}
        </div>
        <div style={{fontSize:"13px",color:"rgba(255,255,255,0.2)"}}>© 2026 Clearway Health, Inc.</div>
      </footer>

      
    </div>
  );
}



// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [flow, setFlow] = useState("landing");
  const views = { landing:<Landing onFlow={setFlow}/>, home:<PatientHome onFlow={setFlow}/>, checkin:<DailyCheckin onFlow={setFlow}/>, session:<SessionPrep onFlow={setFlow}/>, exercise:<Exercises onFlow={setFlow}/>, progress:<Progress onFlow={setFlow}/>, provider:<ProviderDash onFlow={setFlow}/>, onboarding:<Onboarding onFlow={setFlow}/> };
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=DM+Sans:wght@400;500;600;700&display=swap');*{box-sizing:border-box;}body{margin:0;}button,input,textarea{font-family:'DM Sans',sans-serif;}`}</style>
      {views[flow]}
      <FlowSwitcher current={flow} onChange={setFlow}/>
    </>
  );
}
