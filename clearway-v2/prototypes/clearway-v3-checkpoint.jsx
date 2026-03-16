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
  { id: 1, title: "Box Breathing",         duration: "4 min",  type: "Breathing",   assigned: true,  done: false, icon: "◈", desc: "Breathe in for 4, hold for 4, out for 4, hold for 4. Repeat until you feel your shoulders drop." },
  { id: 2, title: "Thought Record",        duration: "8 min",  type: "Journaling",  assigned: true,  done: true,  icon: "◇", desc: "Write down a thought that's been bothering you. Then look at it from the outside." },
  { id: 3, title: "Gratitude Log",         duration: "3 min",  type: "Reflection",  assigned: false, done: false, icon: "✦", desc: "Three good things that happened today. Doesn't have to be big." },
  { id: 4, title: "5-4-3-2-1 Grounding",  duration: "3 min",  type: "Grounding",   assigned: false, done: false, icon: "🌿", desc: "Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. Brings you back to right now." },
  { id: 5, title: "Worry Parking",         duration: "5 min",  type: "Journaling",  assigned: false, done: false, icon: "◉", desc: "Write down what's worrying you and park it here. It'll be waiting if you need it — but now you can set it down." },
  { id: 6, title: "Wind-Down",             duration: "7 min",  type: "Meditation",  assigned: true,  done: false, icon: "🌙", desc: "A short guided moment before sleep. Notice what's still on your mind — and let it be there without solving it." },
  { id: 7, title: "Sleep Sounds",          duration: "∞",      type: "Sleep",       assigned: false, done: false, icon: "🎵", desc: "Rain, forest, or white noise. Pick what feels right and set a timer. No thinking required." },
  { id: 8, title: "Morning Check-In",      duration: "1 min",  type: "Breathing",   assigned: true,  done: false, icon: "☀️", desc: "Before your day starts — one breath. Notice how you're feeling. That's enough." },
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
    { id:"pricing",    label:"Pricing Page"            },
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

        {/* AI Follow-up card (Growth feature) */}
        <AIFollowUpCard onFlow={onFlow}/>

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
  const [voiceMode, setVoiceMode] = useState(false);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [voiceDone, setVoiceDone] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showDistress, setShowDistress] = useState(false);
  const [summaryConfirmed, setSummaryConfirmed] = useState(false);

  const sleepOptions = ["< 5 hrs","5–6 hrs","6–7 hrs","7–8 hrs","8+ hrs"];
  const MAX_SECONDS = 90;

  // Simulated AI summary based on mood
  const aiSummary = {
    mood: MOODS[mood]?.label || "—",
    sleep: sleepOptions[sleep] || "—",
    themes: ["Work stress mentioned", "Feeling overwhelmed mid-week", "Some positive moments with family"],
    quote: "\"I've just been really in my head about work. Wednesday was hard but the weekend helped a bit.\""
  };

  // Simulate recording
  const startRecording = () => {
    setRecording(true);
    setSeconds(0);
    const interval = setInterval(() => {
      setSeconds(s => {
        if (s >= MAX_SECONDS - 1) {
          clearInterval(interval);
          setRecording(false);
          setVoiceDone(true);
          // Simulate distress detection for "Struggling" mood
          if (mood === 0) setShowDistress(true);
          else setShowSummary(true);
          return MAX_SECONDS;
        }
        return s + 1;
      });
    }, 100); // Fast for demo
  };

  const stopRecording = () => {
    setRecording(false);
    setVoiceDone(true);
    if (mood === 0) setShowDistress(true);
    else setShowSummary(true);
  };

  const arc = (pct) => {
    const r = 54; const cx = 60; const cy = 60;
    const angle = pct * 2 * Math.PI - Math.PI / 2;
    const x = cx + r * Math.cos(angle); const y = cy + r * Math.sin(angle);
    return pct >= 1 ? `M${cx},${cy-r} A${r},${r} 0 1,1 ${cx-0.01},${cy-r}` :
      `M${cx},${cy-r} A${r},${r} 0 ${pct>0.5?1:0},1 ${x.toFixed(2)},${y.toFixed(2)}`;
  };

  // Distress screen
  if (showDistress) return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",padding:"24px"}}>
      <div style={{maxWidth:420,width:"100%"}}>
        <div style={{background:"white",borderRadius:"24px",padding:"32px",border:"1px solid #e8f0e8",textAlign:"center",marginBottom:"16px"}}>
          <div style={{width:56,height:56,borderRadius:"50%",background:"rgba(74,124,89,0.1)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",fontSize:"24px"}}>🌿</div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"24px",color:"#1a2e1a",margin:"0 0 12px"}}>It sounds like things are hard right now.</h2>
          <p style={{fontSize:"15px",color:"#6a8a6a",lineHeight:1.65,margin:"0 0 24px"}}>Dr. Rivera has been quietly notified and can see how you're doing. You don't have to wait for your next session to reach out.</p>
          <button onClick={()=>onFlow("home")} style={{width:"100%",padding:"14px",borderRadius:"12px",border:"none",background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",fontSize:"15px",marginBottom:"10px",fontFamily:"'DM Sans',sans-serif"}}>Send a message to Dr. Rivera</button>
          <button onClick={()=>{setShowDistress(false);setShowSummary(true);}} style={{width:"100%",padding:"14px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Continue check-in</button>
        </div>
        <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"14px",padding:"14px 16px",border:"1px solid rgba(74,124,89,0.12)",textAlign:"center"}}>
          <div style={{fontSize:"12px",color:"#4a6741",lineHeight:1.5}}>Dr. Rivera has been silently notified. She'll reach out before your next session.</div>
        </div>
      </div>
    </div>
  );

  // AI Summary confirmation screen
  if (showSummary && !summaryConfirmed) return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",paddingBottom:80}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <button onClick={()=>setShowSummary(false)} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer",fontWeight:500}}>← Edit</button>
        <div style={{fontSize:"13px",color:"#6a8a6a",fontWeight:500}}>Review before sending</div>
        <div style={{width:60}}/>
      </div>
      <div style={{maxWidth:480,margin:"0 auto",padding:"0 24px"}}>
        <div style={{marginBottom:"24px"}}>
          <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>✦ Clearway heard this</div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"24px",color:"#1a2e1a",margin:"0 0 6px"}}>Here's what we'll send to Dr. Rivera.</h2>
          <p style={{fontSize:"14px",color:"#8aa88a",margin:0}}>Does this look right? Edit anything before it sends.</p>
        </div>

        {/* Structured summary */}
        <div style={{background:"white",borderRadius:"20px",padding:"24px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"20px"}}>
            <div style={{background:"#f7f9f7",borderRadius:"12px",padding:"14px"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"4px"}}>Mood</div>
              <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                <span style={{fontSize:"20px"}}>{MOODS[mood]?.emoji}</span>
                <span style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>{MOODS[mood]?.label}</span>
              </div>
            </div>
            <div style={{background:"#f7f9f7",borderRadius:"12px",padding:"14px"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"4px"}}>Sleep</div>
              <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>{sleepOptions[sleep]}</div>
            </div>
          </div>
          <div style={{marginBottom:"16px"}}>
            <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"8px"}}>Key themes</div>
            <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
              {aiSummary.themes.map((t,i)=>(
                <div key={i} style={{display:"flex",gap:"8px",alignItems:"center"}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#6fa67d",flexShrink:0}}/>
                  <span style={{fontSize:"13px",color:"#4a6741"}}>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"12px",padding:"14px",border:"1px solid rgba(74,124,89,0.1)"}}>
            <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"6px"}}>In your words</div>
            <div style={{fontSize:"13px",color:"#4a6741",lineHeight:1.6,fontStyle:"italic"}}>{aiSummary.quote}</div>
          </div>
        </div>

        <div style={{fontSize:"12px",color:"#9ab09a",textAlign:"center",marginBottom:"16px"}}>Tap any section to edit before sending</div>

        <button onClick={()=>{setSummaryConfirmed(true);setTimeout(()=>onFlow("home"),1200);}} style={{
          width:"100%",padding:"16px",borderRadius:"14px",border:"none",
          background:"linear-gradient(135deg,#4a7c59,#6fa67d)",
          color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",
          fontFamily:"'DM Sans',sans-serif"
        }}>Looks right — send to Dr. Rivera ✓</button>
        <button onClick={()=>setShowSummary(false)} style={{
          width:"100%",marginTop:"10px",padding:"14px",borderRadius:"14px",
          border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",
          fontWeight:500,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"
        }}>Edit something</button>
      </div>
    </div>
  );

  // Sent confirmation
  if (summaryConfirmed) return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",padding:"24px"}}>
      <div style={{maxWidth:420,width:"100%",textAlign:"center"}}>
        <div style={{fontSize:"56px",marginBottom:"20px"}}>🌿</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 12px"}}>Check-in sent.</h2>
        <p style={{color:"#6a8a6a",fontSize:"15px",lineHeight:1.6,margin:"0 0 32px"}}>Dr. Rivera will see this before your session.</p>
        <button onClick={()=>onFlow("home")} style={{width:"100%",padding:"16px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif"}}>Back to home</button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px"}}>
        <button onClick={()=>step>0?setStep(s=>s-1):onFlow("home")} style={{padding:"8px 16px",borderRadius:"10px",background:"white",border:"1px solid #e8f0e8",color:"#6a8a6a",fontSize:"13px",cursor:"pointer",fontWeight:500}}>← Back</button>
        <div style={{display:"flex",gap:"6px"}}>
          {[0,1,2].map(i=>(
            <div key={i} style={{width:i===step?24:6,height:6,borderRadius:"3px",background:i<=step?"#4a7c59":"#d4e4d4",transition:"width 0.3s"}}/>
          ))}
        </div>
        <div style={{width:60}}/>
      </div>

      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px",maxWidth:480,margin:"0 auto",width:"100%"}}>

        {/* Step 0: Mood */}
        {step===0 && (
          <div>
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
              color:mood!==null?"white":"#8aa88a",fontWeight:700,cursor:mood!==null?"pointer":"default",fontSize:"16px",
              fontFamily:"'DM Sans',sans-serif"
            }}>Continue</button>
          </div>
        )}

        {/* Step 1: Sleep */}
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
              color:sleep!==null?"white":"#8aa88a",fontWeight:700,cursor:sleep!==null?"pointer":"default",fontSize:"16px",
              fontFamily:"'DM Sans',sans-serif"
            }}>Continue</button>
          </div>
        )}

        {/* Step 2: Voice or text "want to say more?" */}
        {step===2 && !voiceMode && !voiceDone && (
          <div>
            <div style={{textAlign:"center",marginBottom:"32px"}}>
              <div style={{fontSize:"48px",marginBottom:"16px"}}>🎙</div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 8px"}}>Want to say more?</h2>
              <p style={{color:"#8aa88a",margin:0,fontSize:"15px",lineHeight:1.6}}>Speak for up to 90 seconds — or skip. AI will pull out the key themes for Dr. Rivera.</p>
            </div>

            {/* Voice button — hero */}
            <button onClick={()=>{setVoiceMode(true);startRecording();}} style={{
              width:"100%",padding:"20px",borderRadius:"20px",border:"none",
              background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",
              fontSize:"16px",marginBottom:"12px",fontFamily:"'DM Sans',sans-serif",
              display:"flex",alignItems:"center",justifyContent:"center",gap:"12px"
            }}>
              <span style={{fontSize:"22px"}}>🎙</span> Tap to speak
            </button>

            {/* Type fallback */}
            <button onClick={()=>onFlow("home")} style={{
              width:"100%",padding:"14px",borderRadius:"14px",
              border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",
              fontWeight:500,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif",
              marginBottom:"12px"
            }}>Prefer to type instead →</button>

            {/* Skip */}
            <button onClick={()=>onFlow("home")} style={{
              width:"100%",padding:"12px",borderRadius:"14px",
              border:"none",background:"transparent",color:"#9ab09a",
              fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"
            }}>Skip — just send mood + sleep</button>

            {/* Summary of what's already captured */}
            <div style={{marginTop:"20px",padding:"14px 16px",borderRadius:"12px",background:"rgba(74,124,89,0.06)",border:"1px solid rgba(74,124,89,0.12)"}}>
              <div style={{display:"flex",gap:"12px",alignItems:"center"}}>
                <span style={{fontSize:"18px"}}>{MOODS[mood]?.emoji}</span>
                <div>
                  <div style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>{MOODS[mood]?.label} · {sleepOptions[sleep]}</div>
                  <div style={{fontSize:"12px",color:"#8aa88a"}}>Already captured</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Recording in progress */}
        {step===2 && voiceMode && recording && (
          <div style={{textAlign:"center"}}>
            <div style={{marginBottom:"32px"}}>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 8px"}}>Listening...</h2>
              <p style={{color:"#8aa88a",margin:0,fontSize:"15px"}}>Take your time. Tap stop when you're done.</p>
            </div>

            {/* Arc timer */}
            <div style={{position:"relative",width:120,height:120,margin:"0 auto 32px"}}>
              <svg width="120" height="120" style={{transform:"rotate(0deg)"}}>
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e8f0e8" strokeWidth="6"/>
                <path d={arc(seconds/MAX_SECONDS)} fill="none" stroke="#4a7c59" strokeWidth="6" strokeLinecap="round"/>
              </svg>
              <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <div style={{fontSize:"22px",fontWeight:700,color:"#1a2e1a",fontFamily:"'Fraunces',serif"}}>{MAX_SECONDS-Math.floor(seconds)}s</div>
                <div style={{width:8,height:8,borderRadius:"50%",background:"#e57373",marginTop:"4px",animation:"pulse 1s infinite"}}/>
              </div>
            </div>

            {/* Pulsing waveform visual */}
            <div style={{display:"flex",gap:"4px",justifyContent:"center",alignItems:"center",height:40,marginBottom:"32px"}}>
              {[6,14,22,10,18,8,24,12,20,6,16,10,22,8,14].map((h,i)=>(
                <div key={i} style={{width:3,height:h,borderRadius:"2px",background:"#4a7c59",opacity:0.6+Math.sin(i)*0.3}}/>
              ))}
            </div>

            <button onClick={stopRecording} style={{
              padding:"16px 40px",borderRadius:"14px",border:"2px solid #1a2e1a",
              background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",
              fontSize:"15px",fontFamily:"'DM Sans',sans-serif"
            }}>Stop</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AI FOLLOW-UP CARD (Growth feature, shown on home) ────────────────────────
function AIFollowUpCard({ onFlow }) {
  const [step, setStep] = useState(0); // 0=question, 1=response, 2=followup, 3=done
  const [response, setResponse] = useState("");
  const [response2, setResponse2] = useState("");

  const exchanges = [
    {
      from:"clearway",
      text:"Yesterday you mentioned work stress. How has that been today — any better, or still weighing on you?"
    },
    {
      from:"clearway",
      text:"That makes sense. When you notice the stress building, where do you feel it most — your thoughts, or more physically?"
    },
  ];

  if (step===3) return (
    <div style={{background:"white",borderRadius:"20px",padding:"20px 24px",border:"1px solid #e8f0e8",marginBottom:"16px"}}>
      <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <span style={{color:"white",fontSize:"11px",fontWeight:700}}>C</span>
        </div>
        <div>
          <div style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>Reflection saved</div>
          <div style={{fontSize:"12px",color:"#8aa88a"}}>Dr. Rivera will see this in your session brief</div>
        </div>
        <span style={{marginLeft:"auto",color:"#4a7c59",fontSize:"16px"}}>✓</span>
      </div>
    </div>
  );

  return (
    <div style={{background:"white",borderRadius:"20px",padding:"20px 24px",border:"1.5px solid rgba(74,124,89,0.2)",marginBottom:"16px"}}>
      {/* Header */}
      <div style={{display:"flex",gap:"10px",alignItems:"center",marginBottom:"16px"}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <span style={{color:"white",fontSize:"11px",fontWeight:700}}>C</span>
        </div>
        <div>
          <div style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>Clearway check-in</div>
          <div style={{fontSize:"11px",color:"#8aa88a"}}>Based on yesterday · for Dr. Rivera</div>
        </div>
        <button onClick={()=>setStep(3)} style={{marginLeft:"auto",padding:"4px 10px",borderRadius:"8px",border:"1px solid #e8f0e8",background:"transparent",color:"#9ab09a",fontSize:"11px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>Skip</button>
      </div>

      {/* Exchange 1 */}
      <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"14px 16px",marginBottom:"12px"}}>
        <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.6}}>{exchanges[0].text}</div>
      </div>

      {step===0 && (
        <div>
          <textarea
            value={response}
            onChange={e=>setResponse(e.target.value)}
            placeholder="Type your response..."
            style={{width:"100%",minHeight:72,padding:"12px 14px",borderRadius:"12px",border:"1.5px solid #e8f0e8",fontSize:"14px",lineHeight:1.5,fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",resize:"none",outline:"none",boxSizing:"border-box",background:"white"}}
          />
          <div style={{display:"flex",gap:"8px",marginTop:"10px"}}>
            <button onClick={()=>{if(response.trim())setStep(1);}} style={{flex:1,padding:"12px",borderRadius:"12px",border:"none",background:response.trim()?"linear-gradient(135deg,#4a7c59,#6fa67d)":"#e0ece0",color:response.trim()?"white":"#8aa88a",fontWeight:700,cursor:response.trim()?"pointer":"default",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Send →</button>
            <button onClick={()=>setStep(3)} style={{padding:"12px 16px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#9ab09a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Skip</button>
          </div>
        </div>
      )}

      {/* Exchange 2 */}
      {step>=1 && (
        <>
          {/* User response bubble */}
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:"12px"}}>
            <div style={{background:"linear-gradient(135deg,#4a7c59,#6fa67d)",borderRadius:"14px 14px 4px 14px",padding:"12px 16px",maxWidth:"80%"}}>
              <div style={{fontSize:"14px",color:"white",lineHeight:1.5}}>{response}</div>
            </div>
          </div>

          <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"14px 16px",marginBottom:"12px"}}>
            <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.6}}>{exchanges[1].text}</div>
          </div>
        </>
      )}

      {step===1 && (
        <div>
          <textarea
            value={response2}
            onChange={e=>setResponse2(e.target.value)}
            placeholder="Type your response..."
            style={{width:"100%",minHeight:72,padding:"12px 14px",borderRadius:"12px",border:"1.5px solid #e8f0e8",fontSize:"14px",lineHeight:1.5,fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",resize:"none",outline:"none",boxSizing:"border-box",background:"white"}}
          />
          <div style={{display:"flex",gap:"8px",marginTop:"10px"}}>
            <button onClick={()=>{if(response2.trim())setStep(2);}} style={{flex:1,padding:"12px",borderRadius:"12px",border:"none",background:response2.trim()?"linear-gradient(135deg,#4a7c59,#6fa67d)":"#e0ece0",color:response2.trim()?"white":"#8aa88a",fontWeight:700,cursor:response2.trim()?"pointer":"default",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Send →</button>
            <button onClick={()=>setStep(3)} style={{padding:"12px 16px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#9ab09a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Skip</button>
          </div>
        </div>
      )}

      {step===2 && (
        <>
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:"16px"}}>
            <div style={{background:"linear-gradient(135deg,#4a7c59,#6fa67d)",borderRadius:"14px 14px 4px 14px",padding:"12px 16px",maxWidth:"80%"}}>
              <div style={{fontSize:"14px",color:"white",lineHeight:1.5}}>{response2}</div>
            </div>
          </div>
          <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"12px",padding:"14px 16px",border:"1px solid rgba(74,124,89,0.12)",marginBottom:"12px"}}>
            <div style={{fontSize:"12px",color:"#4a7c59",fontWeight:600,marginBottom:"4px"}}>That's helpful context.</div>
            <div style={{fontSize:"13px",color:"#4a6741",lineHeight:1.55}}>Dr. Rivera will see this reflection in your session brief. You're done for today.</div>
          </div>
          <button onClick={()=>setStep(3)} style={{width:"100%",padding:"13px",borderRadius:"12px",border:"none",background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Save to my brief ✓</button>
        </>
      )}
    </div>
  );
}

// ─── SESSION PREP ─────────────────────────────────────────────────────────────
function SessionPrep({ onFlow }) {
  const [answers, setAnswers] = useState({});
  const [voiceQ, setVoiceQ] = useState(null); // which question is in voice mode
  const [voiceStage, setVoiceStage] = useState({}); // {qid: "recording"|"summary"}
  const [voiceSeconds, setVoiceSeconds] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    { id:"well",  prompt:"What went well since your last session?",       placeholder:"Even small things count..." },
    { id:"hard",  prompt:"What was hard or felt like a setback?",         placeholder:"Be honest — this helps Dr. Rivera prepare..." },
    { id:"focus", prompt:"What do you most want to focus on today?",      placeholder:"One thing is enough..." },
  ];

  const MAX_SECONDS = 90;

  const arc = (pct) => {
    const r=54,cx=60,cy=60;
    const angle=pct*2*Math.PI-Math.PI/2;
    const x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle);
    return pct>=1?`M${cx},${cy-r} A${r},${r} 0 1,1 ${cx-0.01},${cy-r}`:`M${cx},${cy-r} A${r},${r} 0 ${pct>0.5?1:0},1 ${x.toFixed(2)},${y.toFixed(2)}`;
  };

  const startVoice = (qid) => {
    setVoiceQ(qid);
    setVoiceStage(p=>({...p,[qid]:"recording"}));
    setVoiceSeconds(p=>({...p,[qid]:0}));
    const interval = setInterval(() => {
      setVoiceSeconds(p => {
        const s = (p[qid]||0)+1;
        if (s >= MAX_SECONDS) { clearInterval(interval); setVoiceStage(pp=>({...pp,[qid]:"summary"})); return {...p,[qid]:MAX_SECONDS}; }
        return {...p,[qid]:s};
      });
    }, 100);
  };

  const stopVoice = (qid) => {
    setVoiceStage(p=>({...p,[qid]:"summary"}));
  };

  const confirmVoice = (qid, aiText) => {
    setAnswers(p=>({...p,[qid]:aiText}));
    setVoiceStage(p=>({...p,[qid]:null}));
    setVoiceQ(null);
  };

  // AI summaries per question
  const aiSummaries = {
    well: "Sleep has been noticeably better this week. Had a good conversation with my sister on Saturday that lifted my mood.",
    hard: "Work stress hit hard on Wednesday — felt anxious and couldn't concentrate. Also missed my morning routine two days in a row.",
    focus: "I want to talk about the anxiety pattern around work deadlines. It keeps coming up and I don't know how to break it.",
  };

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
          <p style={{color:"#8aa88a",fontSize:"14px",margin:0}}>Speak or type — your answers go directly to her.</p>
        </div>

        {questions.map((q,i)=>(
          <div key={q.id} style={{marginBottom:"20px"}}>
            {/* Question header */}
            <div style={{display:"flex",gap:"10px",alignItems:"flex-start",marginBottom:"10px"}}>
              <div style={{width:24,height:24,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                <span style={{color:"white",fontSize:"11px",fontWeight:700}}>{i+1}</span>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:"15px",fontWeight:600,color:"#1a2e1a",lineHeight:1.4}}>{q.prompt}</div>
              </div>
              {/* Voice toggle — only show if not already in voice mode for this q */}
              {voiceStage[q.id]!=="recording" && voiceStage[q.id]!=="summary" && (
                <button onClick={()=>startVoice(q.id)} style={{
                  padding:"5px 10px",borderRadius:"8px",border:"1px solid #e8f0e8",
                  background:"white",color:"#4a7c59",fontSize:"12px",fontWeight:600,
                  cursor:"pointer",fontFamily:"'DM Sans',sans-serif",flexShrink:0,
                  display:"flex",alignItems:"center",gap:"4px"
                }}>
                  🎙 Speak
                </button>
              )}
            </div>

            {/* Recording state */}
            {voiceStage[q.id]==="recording" && (
              <div style={{background:"white",borderRadius:"18px",padding:"20px",border:"1.5px solid rgba(74,124,89,0.2)",textAlign:"center"}}>
                <div style={{fontSize:"13px",color:"#8aa88a",marginBottom:"16px"}}>Listening...</div>
                <div style={{position:"relative",width:80,height:80,margin:"0 auto 16px"}}>
                  <svg width="80" height="80">
                    <circle cx="40" cy="40" r="36" fill="none" stroke="#e8f0e8" strokeWidth="5"/>
                    <path d={arc((voiceSeconds[q.id]||0)/MAX_SECONDS).replace(/60/g,"40").replace(/54/g,"36")} fill="none" stroke="#4a7c59" strokeWidth="5" strokeLinecap="round"/>
                  </svg>
                  <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                    <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a",fontFamily:"'Fraunces',serif"}}>{MAX_SECONDS-Math.floor(voiceSeconds[q.id]||0)}s</div>
                    <div style={{width:6,height:6,borderRadius:"50%",background:"#e57373",marginTop:"2px"}}/>
                  </div>
                </div>
                <div style={{display:"flex",gap:"3px",justifyContent:"center",alignItems:"center",height:28,marginBottom:"16px"}}>
                  {[4,10,16,6,12,5,18,8,14,4,10,6,16,5,10].map((h,i)=>(
                    <div key={i} style={{width:2.5,height:h,borderRadius:"2px",background:"#4a7c59",opacity:0.5+Math.sin(i)*0.4}}/>
                  ))}
                </div>
                <button onClick={()=>stopVoice(q.id)} style={{padding:"10px 28px",borderRadius:"12px",border:"2px solid #1a2e1a",background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Stop</button>
              </div>
            )}

            {/* AI summary confirmation */}
            {voiceStage[q.id]==="summary" && (
              <div style={{background:"white",borderRadius:"18px",padding:"20px",border:"1.5px solid rgba(74,124,89,0.2)"}}>
                <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"10px"}}>✦ Clearway heard this</div>
                <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.65,marginBottom:"16px",fontStyle:"italic"}}>"{aiSummaries[q.id]}"</div>
                <div style={{fontSize:"12px",color:"#9ab09a",marginBottom:"12px"}}>Does this look right? Tap to edit.</div>
                <div style={{display:"flex",gap:"8px"}}>
                  <button onClick={()=>confirmVoice(q.id, aiSummaries[q.id])} style={{flex:1,padding:"11px",borderRadius:"10px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Looks right ✓</button>
                  <button onClick={()=>{setVoiceStage(p=>({...p,[q.id]:null}));setVoiceQ(null);}} style={{padding:"11px 16px",borderRadius:"10px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Edit</button>
                </div>
              </div>
            )}

            {/* Text input — show if not in voice flow, or if confirmed (shows the confirmed text) */}
            {voiceStage[q.id]!=="recording" && voiceStage[q.id]!=="summary" && (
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
            )}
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

        <button onClick={()=>setSubmitted(true)} style={{
          width:"100%",padding:"16px",borderRadius:"14px",border:"none",
          background:"linear-gradient(135deg,#4a7c59,#6fa67d)",
          color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px"
        }}>Send to Dr. Rivera →</button>
      </div>
    </div>
  );
}

// ─── MORNING CHECK-IN EXERCISE ────────────────────────────────────────────────
function MorningCheckinExercise({ active, onDone }) {
  const [stage, setStage] = useState("prompt");
  const [seconds, setSeconds] = useState(0);
  const MAX_SECONDS = 90;

  const startRecording = () => {
    setStage("recording");
    setSeconds(0);
    const interval = setInterval(() => {
      setSeconds(s => {
        if (s >= MAX_SECONDS - 1) { clearInterval(interval); setStage("summary"); return MAX_SECONDS; }
        return s + 1;
      });
    }, 100);
  };

  const arc = (pct) => {
    const r=54,cx=60,cy=60;
    const angle=pct*2*Math.PI-Math.PI/2;
    const x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle);
    return pct>=1?`M${cx},${cy-r} A${r},${r} 0 1,1 ${cx-0.01},${cy-r}`:`M${cx},${cy-r} A${r},${r} 0 ${pct>0.5?1:0},1 ${x.toFixed(2)},${y.toFixed(2)}`;
  };

  if (stage==="prompt") return (
    <div style={{textAlign:"center"}}>
      <div style={{marginBottom:"32px"}}>
        <div style={{fontSize:"12px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>Morning Check-In · 1 min</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 12px"}}>How are you starting today?</h2>
        <p style={{color:"#8aa88a",fontSize:"14px",margin:0,lineHeight:1.6}}>{active.desc}</p>
      </div>
      <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"20px",padding:"28px",border:"1px solid rgba(74,124,89,0.12)",marginBottom:"28px"}}>
        <div style={{fontSize:"36px",marginBottom:"12px"}}>☀️</div>
        <p style={{fontSize:"15px",color:"#4a6741",lineHeight:1.65,margin:0,fontStyle:"italic"}}>"Before your day starts — one breath. Notice how you're feeling. That's enough."</p>
      </div>
      <button onClick={startRecording} style={{width:"100%",padding:"18px",borderRadius:"16px",border:"none",background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",marginBottom:"12px",fontFamily:"'DM Sans',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",gap:"12px"}}>
        <span style={{fontSize:"22px"}}>🎙</span> Speak your check-in
      </button>
      <button onClick={onDone} style={{width:"100%",padding:"14px",borderRadius:"14px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Prefer to type instead →</button>
    </div>
  );

  if (stage==="recording") return (
    <div style={{textAlign:"center"}}>
      <div style={{marginBottom:"32px"}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",margin:"0 0 8px"}}>Listening...</h2>
        <p style={{color:"#8aa88a",margin:0,fontSize:"15px"}}>Take your time. Tap stop when you're done.</p>
      </div>
      <div style={{position:"relative",width:120,height:120,margin:"0 auto 32px"}}>
        <svg width="120" height="120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#e8f0e8" strokeWidth="6"/>
          <path d={arc(seconds/MAX_SECONDS)} fill="none" stroke="#4a7c59" strokeWidth="6" strokeLinecap="round"/>
        </svg>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <div style={{fontSize:"22px",fontWeight:700,color:"#1a2e1a",fontFamily:"'Fraunces',serif"}}>{MAX_SECONDS-Math.floor(seconds)}s</div>
          <div style={{width:8,height:8,borderRadius:"50%",background:"#e57373",marginTop:"4px"}}/>
        </div>
      </div>
      <div style={{display:"flex",gap:"4px",justifyContent:"center",alignItems:"center",height:40,marginBottom:"32px"}}>
        {[5,12,20,8,16,6,22,10,18,5,14,8,20,6,12].map((h,i)=>(
          <div key={i} style={{width:3,height:h,borderRadius:"2px",background:"#4a7c59",opacity:0.5+Math.sin(i)*0.4}}/>
        ))}
      </div>
      <button onClick={()=>setStage("summary")} style={{padding:"16px 40px",borderRadius:"14px",border:"2px solid #1a2e1a",background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",fontSize:"15px",fontFamily:"'DM Sans',sans-serif"}}>Stop</button>
    </div>
  );

  if (stage==="summary") return (
    <div>
      <div style={{marginBottom:"24px"}}>
        <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>✦ Clearway heard this</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"24px",color:"#1a2e1a",margin:"0 0 6px"}}>Here's what we'll note for Dr. Rivera.</h2>
        <p style={{fontSize:"14px",color:"#8aa88a",margin:0}}>Does this look right?</p>
      </div>
      <div style={{background:"white",borderRadius:"20px",padding:"24px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
        <div style={{marginBottom:"16px"}}>
          <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"8px"}}>Morning feeling</div>
          <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
            <span style={{fontSize:"20px"}}>🌤</span>
            <span style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a"}}>Cautiously okay</span>
          </div>
        </div>
        <div style={{marginBottom:"16px"}}>
          <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"8px"}}>What's on your mind</div>
          <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
            {["Feeling a bit heavy but present","Noticed tension in shoulders","Looking forward to the afternoon"].map((t,i)=>(
              <div key={i} style={{display:"flex",gap:"8px",alignItems:"center"}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#6fa67d",flexShrink:0}}/>
                <span style={{fontSize:"13px",color:"#4a6741"}}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"12px",padding:"14px",border:"1px solid rgba(74,124,89,0.1)"}}>
          <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"6px"}}>In your words</div>
          <div style={{fontSize:"13px",color:"#4a6741",lineHeight:1.6,fontStyle:"italic"}}>"I woke up a little foggy but I'm trying to stay present. Shoulders are tight. I think today will be okay."</div>
        </div>
      </div>
      <div style={{fontSize:"12px",color:"#9ab09a",textAlign:"center",marginBottom:"16px"}}>Tap to edit anything before it saves</div>
      <button onClick={()=>setStage("confirmed")} style={{width:"100%",padding:"16px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif",marginBottom:"10px"}}>Looks right — save ✓</button>
      <button onClick={()=>setStage("prompt")} style={{width:"100%",padding:"14px",borderRadius:"14px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Edit something</button>
    </div>
  );

  return (
    <div style={{textAlign:"center",paddingTop:"40px"}}>
      <div style={{fontSize:"56px",marginBottom:"20px"}}>☀️</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",margin:"0 0 12px"}}>Good morning.</h2>
      <p style={{color:"#6a8a6a",fontSize:"15px",lineHeight:1.6,margin:"0 0 32px"}}>Dr. Rivera will see this. Now go have your day.</p>
      <button onClick={onDone} style={{width:"100%",padding:"16px",borderRadius:"14px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"16px",fontFamily:"'DM Sans',sans-serif"}}>Done ✓</button>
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
          ) : active.id===8 ? (
            // Morning Check-In — voice first
            <MorningCheckinExercise active={active} onDone={()=>{setActive(null);setPlaying(false);}}/>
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

// ─── PROVIDER VOICE TOOLS ─────────────────────────────────────────────────────
function ProviderVoiceTools({ patient }) {
  const [activeMode, setActiveMode] = useState(null); // "note" | "plan" | "flag"
  const [stage, setStage] = useState("idle"); // idle | recording | summary | confirmed
  const [seconds, setSeconds] = useState(0);
  const [savedNotes, setSavedNotes] = useState([]);
  const [savedPlan, setSavedPlan] = useState(null);
  const [savedFlags, setSavedFlags] = useState([]);
  const MAX_SECONDS = 90;

  const arc = (pct) => {
    const r=54,cx=60,cy=60;
    const angle=pct*2*Math.PI-Math.PI/2;
    const x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle);
    return pct>=1?`M${cx},${cy-r} A${r},${r} 0 1,1 ${cx-0.01},${cy-r}`:`M${cx},${cy-r} A${r},${r} 0 ${pct>0.5?1:0},1 ${x.toFixed(2)},${y.toFixed(2)}`;
  };

  const startRecording = () => {
    setStage("recording");
    setSeconds(0);
    const interval = setInterval(()=>{
      setSeconds(s=>{
        if(s>=MAX_SECONDS-1){clearInterval(interval);setStage("summary");return MAX_SECONDS;}
        return s+1;
      });
    },100);
  };

  const stopRecording = () => setStage("summary");

  const confirm = () => {
    if(activeMode==="note") setSavedNotes(n=>[...n,{date:"Today, 2:14 PM",...aiOutputs.note}]);
    if(activeMode==="plan") setSavedPlan({date:"Today",...aiOutputs.plan});
    if(activeMode==="flag") setSavedFlags(f=>[...f,{date:"Today, 2:14 PM",...aiOutputs.flag}]);
    setStage("confirmed");
  };

  const reset = () => { setStage("idle"); setActiveMode(null); };

  // Simulated AI outputs per mode
  const aiOutputs = {
    note: {
      summary:"Good session. Marcus opened up about the connection between work anxiety and his father's high expectations — a new disclosure. Responded well to the cognitive reframe around 'good enough.' Mood lifted noticeably in the second half.",
      observations:["First mention of father's expectations as an anxiety driver","Strong response to cognitive restructuring","Self-critical language decreased mid-session"],
      interventions:["Cognitive reframe — 'good enough' vs perfectionism","Collaborative review of PHQ-9 trend"],
      homework:"Assigned Worry Parking exercise. Asked Marcus to notice one 'should' thought per day and write it down.",
      nextFocus:"Explore family dynamic around achievement. Consider whether Worry Parking surfaces any related themes."
    },
    plan: {
      patient:patient.name,
      dx:patient.dx,
      goals:[
        "Reduce PHQ-9 to below 5 and maintain for 4+ weeks",
        "Develop distress tolerance skills for work-related anxiety",
        "Identify and restructure core beliefs around achievement and failure",
      ],
      modality:"CBT with behavioral activation",
      frequency:"Weekly, 50-minute sessions",
      targetSessions:"16–20 sessions",
      reviewDate:"Session 16 (approx. 4 months)",
      riskLevel:"Low — no active SI, strong therapeutic alliance"
    },
    flag: {
      note:"Patient disclosed family history of anxiety today — father described as 'very high expectations, never satisfied.' First mention of family dynamic. Worth tracking as a potential core belief driver.",
      type:"Clinical observation"
    }
  };

  const modeConfig = {
    note:  { label:"Session note",    icon:"🎙", color:"#4a7c59", prompt:"Speak your session note. What happened, what you observed, what's next." },
    plan:  { label:"Treatment plan",  icon:"📋", color:"#5c6bc0", prompt:"Speak the treatment plan. Goals, modality, frequency, review date." },
    flag:  { label:"Clinical flag",   icon:"⚑",  color:"#f59e0b", prompt:"Speak a quick clinical observation to flag for the record." },
  };

  return (
    <div style={{gridColumn:"1/-1"}}>

      {/* Action buttons row */}
      {stage==="idle" && (
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px",marginBottom: savedNotes.length||savedPlan||savedFlags.length ? "20px" : "0"}}>
          {Object.entries(modeConfig).map(([mode,cfg])=>(
            <button key={mode} onClick={()=>{setActiveMode(mode);setStage("prompt");}} style={{
              padding:"16px 20px",borderRadius:"16px",border:"1.5px solid #e8f0e8",
              background:"white",cursor:"pointer",textAlign:"left",
              fontFamily:"'DM Sans',sans-serif",
              display:"flex",flexDirection:"column",gap:"8px"
            }}>
              <div style={{fontSize:"20px"}}>{cfg.icon}</div>
              <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a"}}>{cfg.label}</div>
              <div style={{fontSize:"11px",color:"#8aa88a",lineHeight:1.4}}>
                {mode==="note"  && "Post-session · AI structures it"}
                {mode==="plan"  && "Speak it · AI formats it"}
                {mode==="flag"  && "Quick capture · saved to record"}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Prompt screen */}
      {stage==="prompt" && activeMode && (
        <div style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
            <div>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:"4px"}}>{modeConfig[activeMode].label}</div>
              <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"20px",color:"#1a2e1a",margin:0}}>Ready when you are.</h3>
            </div>
            <button onClick={reset} style={{padding:"6px 12px",borderRadius:"8px",border:"1px solid #e8f0e8",background:"transparent",color:"#8aa88a",fontSize:"12px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>Cancel</button>
          </div>
          <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 20px",marginBottom:"20px"}}>
            <div style={{fontSize:"14px",color:"#4a6741",lineHeight:1.65}}>{modeConfig[activeMode].prompt}</div>
          </div>
          <div style={{display:"flex",gap:"10px"}}>
            <button onClick={startRecording} style={{
              flex:1,padding:"16px",borderRadius:"14px",border:"none",
              background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",
              fontSize:"15px",fontFamily:"'DM Sans',sans-serif",
              display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"
            }}>
              <span style={{fontSize:"18px"}}>🎙</span> Start speaking
            </button>
            <button onClick={()=>setStage("summary")} style={{
              padding:"16px 20px",borderRadius:"14px",border:"1.5px solid #e8f0e8",
              background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",
              fontSize:"14px",fontFamily:"'DM Sans',sans-serif"
            }}>Type instead</button>
          </div>
        </div>
      )}

      {/* Recording screen */}
      {stage==="recording" && activeMode && (
        <div style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",marginBottom:"12px",textAlign:"center"}}>
          <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:"16px"}}>{modeConfig[activeMode].label} · Listening</div>
          <div style={{position:"relative",width:120,height:120,margin:"0 auto 24px"}}>
            <svg width="120" height="120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#e8f0e8" strokeWidth="6"/>
              <path d={arc(seconds/MAX_SECONDS)} fill="none" stroke="#4a7c59" strokeWidth="6" strokeLinecap="round"/>
            </svg>
            <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
              <div style={{fontSize:"22px",fontWeight:700,color:"#1a2e1a",fontFamily:"'Fraunces',serif"}}>{MAX_SECONDS-Math.floor(seconds)}s</div>
              <div style={{width:8,height:8,borderRadius:"50%",background:"#e57373",marginTop:"4px"}}/>
            </div>
          </div>
          <div style={{display:"flex",gap:"4px",justifyContent:"center",alignItems:"center",height:36,marginBottom:"24px"}}>
            {[5,12,20,8,16,6,22,10,18,5,14,8,20,6,12,18,10,22].map((h,i)=>(
              <div key={i} style={{width:3,height:h,borderRadius:"2px",background:"#4a7c59",opacity:0.5+Math.sin(i)*0.4}}/>
            ))}
          </div>
          <div style={{display:"flex",gap:"10px",justifyContent:"center"}}>
            <button onClick={stopRecording} style={{padding:"13px 32px",borderRadius:"12px",border:"2px solid #1a2e1a",background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Stop</button>
            <button onClick={reset} style={{padding:"13px 20px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#8aa88a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Cancel</button>
          </div>
        </div>
      )}

      {/* AI Summary — Session Note */}
      {stage==="summary" && activeMode==="note" && (
        <div style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
          <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>✦ AI structured your note</div>
          <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"20px",color:"#1a2e1a",margin:"0 0 4px"}}>Does this look right?</h3>
          <p style={{fontSize:"13px",color:"#8aa88a",margin:"0 0 20px"}}>Tap any section to edit before saving.</p>

          <div style={{display:"flex",flexDirection:"column",gap:"14px",marginBottom:"20px"}}>
            <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 18px"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"8px"}}>Session summary</div>
              <div style={{fontSize:"13px",color:"#1a2e1a",lineHeight:1.65}}>{aiOutputs.note.summary}</div>
            </div>
            <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 18px"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"8px"}}>Clinical observations</div>
              {aiOutputs.note.observations.map((o,i)=>(
                <div key={i} style={{display:"flex",gap:"8px",alignItems:"flex-start",marginBottom:"6px"}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#6fa67d",flexShrink:0,marginTop:"5px"}}/>
                  <span style={{fontSize:"13px",color:"#4a6741",lineHeight:1.5}}>{o}</span>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
              <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 18px"}}>
                <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"6px"}}>Interventions used</div>
                {aiOutputs.note.interventions.map((iv,i)=>(
                  <div key={i} style={{fontSize:"13px",color:"#1a2e1a",lineHeight:1.5,marginBottom:"4px"}}>· {iv}</div>
                ))}
              </div>
              <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 18px"}}>
                <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"6px"}}>Homework assigned</div>
                <div style={{fontSize:"13px",color:"#1a2e1a",lineHeight:1.5}}>{aiOutputs.note.homework}</div>
              </div>
            </div>
            <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"14px",padding:"16px 18px",border:"1px solid rgba(74,124,89,0.12)"}}>
              <div style={{fontSize:"11px",color:"#4a7c59",fontWeight:600,marginBottom:"6px"}}>◈ Focus for next session</div>
              <div style={{fontSize:"13px",color:"#1a2e1a",lineHeight:1.5}}>{aiOutputs.note.nextFocus}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:"10px"}}>
            <button onClick={confirm} style={{flex:1,padding:"14px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Save to record ✓</button>
            <button onClick={()=>setStage("prompt")} style={{padding:"14px 20px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Edit</button>
          </div>
        </div>
      )}

      {/* AI Summary — Treatment Plan */}
      {stage==="summary" && activeMode==="plan" && (
        <div style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
          <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>✦ AI formatted your treatment plan</div>
          <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"20px",color:"#1a2e1a",margin:"0 0 4px"}}>Does this look right?</h3>
          <p style={{fontSize:"13px",color:"#8aa88a",margin:"0 0 20px"}}>Review and edit before saving.</p>

          <div style={{display:"flex",flexDirection:"column",gap:"12px",marginBottom:"20px"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"12px"}}>
              {[
                {label:"Patient",val:aiOutputs.plan.patient},
                {label:"Diagnosis",val:aiOutputs.plan.dx},
                {label:"Risk level",val:aiOutputs.plan.riskLevel},
              ].map((f,i)=>(
                <div key={i} style={{background:"#f7f9f7",borderRadius:"12px",padding:"14px 16px"}}>
                  <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"4px"}}>{f.label}</div>
                  <div style={{fontSize:"13px",color:"#1a2e1a",fontWeight:600,lineHeight:1.4}}>{f.val}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#f7f9f7",borderRadius:"14px",padding:"16px 18px"}}>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"10px"}}>Treatment goals</div>
              {aiOutputs.plan.goals.map((g,i)=>(
                <div key={i} style={{display:"flex",gap:"10px",alignItems:"flex-start",marginBottom:"8px"}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                    <span style={{color:"white",fontSize:"10px",fontWeight:700}}>{i+1}</span>
                  </div>
                  <span style={{fontSize:"13px",color:"#1a2e1a",lineHeight:1.55}}>{g}</span>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
              {[
                {label:"Modality",val:aiOutputs.plan.modality},
                {label:"Frequency",val:aiOutputs.plan.frequency},
                {label:"Target sessions",val:aiOutputs.plan.targetSessions},
                {label:"Review date",val:aiOutputs.plan.reviewDate},
              ].map((f,i)=>(
                <div key={i} style={{background:"#f7f9f7",borderRadius:"12px",padding:"14px 16px"}}>
                  <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"4px"}}>{f.label}</div>
                  <div style={{fontSize:"13px",color:"#1a2e1a",fontWeight:500}}>{f.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:"10px"}}>
            <button onClick={confirm} style={{flex:1,padding:"14px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Save treatment plan ✓</button>
            <button onClick={()=>setStage("prompt")} style={{padding:"14px 20px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Edit</button>
          </div>
        </div>
      )}

      {/* AI Summary — Clinical Flag */}
      {stage==="summary" && activeMode==="flag" && (
        <div style={{background:"white",borderRadius:"20px",padding:"28px",border:"1px solid #e8f0e8",marginBottom:"12px"}}>
          <div style={{fontSize:"11px",color:"#f59e0b",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"8px"}}>⚑ Clinical flag</div>
          <h3 style={{fontFamily:"'Fraunces',serif",fontSize:"20px",color:"#1a2e1a",margin:"0 0 4px"}}>Does this look right?</h3>
          <p style={{fontSize:"13px",color:"#8aa88a",margin:"0 0 20px"}}>This will be appended to the session record.</p>
          <div style={{background:"rgba(245,158,11,0.06)",borderRadius:"14px",padding:"18px 20px",border:"1px solid rgba(245,158,11,0.15)",marginBottom:"20px"}}>
            <div style={{fontSize:"11px",color:"#f59e0b",fontWeight:600,marginBottom:"8px"}}>{aiOutputs.flag.type}</div>
            <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.65}}>{aiOutputs.flag.note}</div>
          </div>
          <div style={{display:"flex",gap:"10px"}}>
            <button onClick={confirm} style={{flex:1,padding:"14px",borderRadius:"12px",border:"none",background:"#1a2e1a",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'DM Sans',sans-serif"}}>Save flag ✓</button>
            <button onClick={()=>setStage("prompt")} style={{padding:"14px 20px",borderRadius:"12px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontWeight:500,cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>Edit</button>
          </div>
        </div>
      )}

      {/* Confirmed */}
      {stage==="confirmed" && (
        <div style={{background:"rgba(74,124,89,0.06)",borderRadius:"16px",padding:"20px 24px",border:"1px solid rgba(74,124,89,0.15)",marginBottom:"12px",display:"flex",gap:"12px",alignItems:"center"}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(74,124,89,0.1)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <span style={{color:"#4a7c59",fontSize:"16px"}}>✓</span>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a"}}>
              {activeMode==="note" && "Session note saved to record"}
              {activeMode==="plan" && "Treatment plan saved"}
              {activeMode==="flag" && "Clinical flag added"}
            </div>
            <div style={{fontSize:"12px",color:"#8aa88a",marginTop:"2px"}}>Today · {patient.name}</div>
          </div>
          <button onClick={reset} style={{padding:"8px 16px",borderRadius:"10px",border:"1.5px solid #e8f0e8",background:"white",color:"#6a8a6a",fontSize:"12px",fontWeight:500,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>Add another</button>
        </div>
      )}

      {/* Saved items */}
      {(savedNotes.length>0 || savedPlan || savedFlags.length>0) && stage==="idle" && (
        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>Saved to record</div>
          {savedNotes.map((n,i)=>(
            <div key={i} style={{background:"white",borderRadius:"14px",padding:"16px 20px",border:"1px solid #e8f0e8",display:"flex",gap:"12px",alignItems:"flex-start"}}>
              <span style={{fontSize:"16px"}}>🎙</span>
              <div style={{flex:1}}>
                <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a",marginBottom:"4px"}}>Session note · {n.date}</div>
                <div style={{fontSize:"12px",color:"#6a8a6a",lineHeight:1.5}}>{n.summary.slice(0,120)}...</div>
              </div>
            </div>
          ))}
          {savedPlan && (
            <div style={{background:"white",borderRadius:"14px",padding:"16px 20px",border:"1px solid #e8f0e8",display:"flex",gap:"12px",alignItems:"flex-start"}}>
              <span style={{fontSize:"16px"}}>📋</span>
              <div style={{flex:1}}>
                <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a",marginBottom:"4px"}}>Treatment plan · {savedPlan.date}</div>
                <div style={{fontSize:"12px",color:"#6a8a6a"}}>{savedPlan.modality} · {savedPlan.frequency} · {savedPlan.targetSessions}</div>
              </div>
            </div>
          )}
          {savedFlags.map((f,i)=>(
            <div key={i} style={{background:"rgba(245,158,11,0.04)",borderRadius:"14px",padding:"16px 20px",border:"1px solid rgba(245,158,11,0.12)",display:"flex",gap:"12px",alignItems:"flex-start"}}>
              <span style={{fontSize:"16px"}}>⚑</span>
              <div style={{flex:1}}>
                <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a",marginBottom:"4px"}}>Clinical flag · {f.date}</div>
                <div style={{fontSize:"12px",color:"#6a8a6a",lineHeight:1.5}}>{f.note.slice(0,120)}...</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function ProviderDash({ onFlow }) {
  const [activePatient, setActivePatient] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const patients = [
    {
      name:"Marcus Webb", initials:"MW", phq:4, gad:3, next:"Today 2:00 PM", sessions:13,
      dx:"MDD, recurrent", streak:8, checkinsThisWeek:6,
      alert:false,
      moodWeek:[3,4,2,3,4,3,null],
      prepAnswers:{
        well:"Sleep has been noticeably better this week. Had a good conversation with my sister on Saturday.",
        hard:"Work stress hit hard on Wednesday — felt anxious and couldn't concentrate.",
        focus:"I want to talk about the anxiety pattern around work deadlines."
      },
      voiceQuote:"\"I've just been really in my head about work. Wednesday was hard but the weekend helped a bit.\"",
      aiThemes:["Work stress (recurring)", "Sleep improvement noted", "Positive family interaction"],
      aiNarrative:"Marcus had a hard Wednesday — work stress came up in three check-ins and his voice note. Sleep has improved to 7hrs average, which he attributes to the sleep routine from week 7. He's asking to focus on the anxiety pattern around deadlines. PHQ-9 steady at 4 for 3 weeks.",
      aiSuggestedFocus:"Consider exploring the work anxiety trigger he flagged on Wednesday — he used the phrase 'in my head' twice.",
      followUpExchange:"Work stress still weighing on me. Feel it mostly in my chest when deadlines are close.",
      exercisesDone:["Box Breathing","Thought Record"],
      exercisesSkipped:["Wind-Down"],
      phqTrend:[18,15,12,9,7,5,4],
    },
    {
      name:"Sara Lim", initials:"SL", phq:16, gad:11, next:"Today 4:00 PM", sessions:5,
      dx:"MDD, GAD", streak:0, checkinsThisWeek:1,
      alert:true, alertMsg:"Checked in as Struggling on Monday. No check-ins since. Voice note flagged distress.",
      moodWeek:[1,0,null,null,null,null,null],
      prepAnswers:{well:"—",hard:"—",focus:"—"},
      voiceQuote:"\"I don't really know what to say. Things have been really hard.\"",
      aiThemes:["Distress signal detected", "Low engagement this week", "No session prep completed"],
      aiNarrative:"Sara has only checked in once this week and flagged distress on Monday. No session prep completed. PHQ-9 at 16 — up from 12 last session. Engagement has dropped sharply over the last two weeks.",
      aiSuggestedFocus:"Start by checking in on how she's doing right now before following the session agenda.",
      followUpExchange:null,
      exercisesDone:[],
      exercisesSkipped:["Box Breathing","Gratitude Log"],
      phqTrend:[14,13,15,12,14,16],
    },
    {
      name:"Priya Nair", initials:"PN", phq:12, gad:8, next:"Thu 10:00 AM", sessions:8,
      dx:"GAD", streak:3, checkinsThisWeek:5,
      alert:false,
      moodWeek:[2,3,3,2,3,null,null],
      prepAnswers:{
        well:"Managed a difficult conversation at work without shutting down.",
        hard:"Sleep still inconsistent. Woke up anxious twice this week.",
        focus:"Sleep anxiety — how to stop dreading bedtime."
      },
      voiceQuote:"\"I actually handled the meeting okay. I was surprised by myself, honestly.\"",
      aiThemes:["Sleep anxiety (recurring)", "Positive coping moment at work", "Self-efficacy improving"],
      aiNarrative:"Priya had a meaningful win this week — she handled a difficult work situation without avoidance, which she flagged with some surprise. Sleep anxiety is still the main concern. PHQ-9 at 12, stable.",
      aiSuggestedFocus:"Reinforce the work coping win before moving to sleep anxiety — she may not have fully processed it.",
      followUpExchange:"Still in my thoughts mostly. Heart races a bit when I think about going to bed.",
      exercisesDone:["5-4-3-2-1 Grounding","Morning Check-In"],
      exercisesSkipped:["Wind-Down"],
      phqTrend:[18,16,15,14,13,12],
    },
    {
      name:"Devon Cole", initials:"DC", phq:7, gad:4, next:"Fri 3:30 PM", sessions:19,
      dx:"MDD, in remission", streak:12, checkinsThisWeek:7,
      alert:false,
      moodWeek:[3,4,4,3,4,4,3],
      prepAnswers:{
        well:"Ran three times this week. Starting to feel like myself again.",
        hard:"Nothing major. A bit of rumination on Tuesday but caught it.",
        focus:"Thinking about reducing session frequency — ready to talk about it."
      },
      voiceQuote:"\"I actually feel pretty good. Like, genuinely — not just saying it.\"",
      aiThemes:["Strong engagement", "Self-awareness improving", "Ready to discuss step-down"],
      aiNarrative:"Devon is doing well — 12-week streak, consistent mood, caught his own rumination this week. He's proactively raising the question of reducing session frequency. PHQ-9 at 7, down from 18 at intake.",
      aiSuggestedFocus:"This may be a natural transition point. Consider a maintenance plan conversation.",
      followUpExchange:"Noticed I was doing that thing where I spiral — but actually stopped myself this time.",
      exercisesDone:["Gratitude Log","Morning Check-In","Thought Record"],
      exercisesSkipped:[],
      phqTrend:[18,16,14,12,10,8,7],
    },
  ];

  const today = patients.filter(p=>p.next.startsWith("Today"));
  const upcoming = patients.filter(p=>!p.next.startsWith("Today"));
  const alerts = patients.filter(p=>p.alert);
  const selected = activePatient ? patients.find(p=>p.name===activePatient) : null;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems = [
    {icon:"◉",label:"Overview",id:"overview"},
    {icon:"◈",label:"Patients",id:"patients"},
    {icon:"◆",label:"Schedule",id:"schedule"},
    {icon:"◇",label:"Outcomes",id:"outcomes"},
    {icon:"✦",label:"Messages",id:"messages"},
  ];

  return (
    <div style={{height:"100vh",background:"#f7f9f7",fontFamily:"'DM Sans',sans-serif",display:"flex",overflow:"hidden"}}>

      {/* ── SIDEBAR ── */}
      <div style={{width:sidebarCollapsed?52:200,background:"#1a2e1a",display:"flex",flexDirection:"column",flexShrink:0,transition:"width 0.2s ease",overflow:"hidden"}}>
        <div style={{padding:sidebarCollapsed?"18px 10px":"20px 16px",display:"flex",alignItems:"center",justifyContent:sidebarCollapsed?"center":"space-between",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
          {!sidebarCollapsed && (
            <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
              <div style={{width:24,height:24,borderRadius:"7px",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"white",fontSize:"10px",fontWeight:700}}>C</span>
              </div>
              <span style={{color:"white",fontFamily:"'Fraunces',serif",fontSize:"14px",fontWeight:700,letterSpacing:"-0.2px"}}>Clearway</span>
            </div>
          )}
          <button onClick={()=>setSidebarCollapsed(c=>!c)} style={{width:24,height:24,borderRadius:"6px",background:"rgba(255,255,255,0.07)",border:"none",color:"rgba(255,255,255,0.4)",cursor:"pointer",fontSize:"11px",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            {sidebarCollapsed?"›":"‹"}
          </button>
        </div>
        <div style={{flex:1,padding:"12px 8px",display:"flex",flexDirection:"column",gap:"2px"}}>
          {navItems.map(item=>(
            <div key={item.id} onClick={()=>{setActiveTab(item.id);setActivePatient(null);}}
              title={sidebarCollapsed?item.label:undefined}
              style={{padding:sidebarCollapsed?"10px":"9px 10px",borderRadius:"8px",color:activeTab===item.id?"#a5d6a7":"rgba(255,255,255,0.4)",fontSize:"12px",fontWeight:activeTab===item.id?600:400,background:activeTab===item.id?"rgba(111,166,125,0.15)":"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:sidebarCollapsed?"center":"flex-start",gap:"9px"}}>
              <span style={{fontSize:"13px",opacity:activeTab===item.id?1:0.7}}>{item.icon}</span>
              {!sidebarCollapsed && <span style={{whiteSpace:"nowrap"}}>{item.label}</span>}
            </div>
          ))}
        </div>
        <div style={{padding:"12px 8px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <button onClick={()=>onFlow("landing")} style={{width:"100%",padding:"8px",borderRadius:"8px",background:"transparent",border:"none",color:"rgba(255,255,255,0.25)",fontSize:"11px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:sidebarCollapsed?"center":"flex-start",gap:"6px"}}>
            <span>←</span>{!sidebarCollapsed&&<span>Home</span>}
          </button>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>

        {selected ? (
          /* ══ PATIENT RECORD ══ */
          <div style={{display:"flex",flexDirection:"column",height:"100%",overflow:"hidden"}}>

            {/* TOP BAR */}
            <div style={{background:"white",borderBottom:"1px solid #eaeeea",padding:"0 28px",height:60,display:"flex",alignItems:"center",gap:"0",flexShrink:0}}>
              <button onClick={()=>setActivePatient(null)} style={{display:"flex",alignItems:"center",gap:"5px",padding:"0",border:"none",background:"transparent",color:"#8aa88a",fontSize:"12px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",marginRight:"20px",flexShrink:0}}>
                <span>←</span> Patients
              </button>
              <div style={{width:"1px",height:24,background:"#eaeeea",marginRight:"20px",flexShrink:0}}/>
              <div style={{width:34,height:34,borderRadius:"50%",background:selected.alert?"linear-gradient(135deg,#e57373,#ef9a9a)":"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginRight:"11px"}}>
                <span style={{color:"white",fontSize:"11px",fontWeight:700}}>{selected.initials}</span>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"baseline",gap:"10px",flexWrap:"wrap"}}>
                  <span style={{fontFamily:"'Fraunces',serif",fontSize:"16px",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.3px"}}>{selected.name}</span>
                  <span style={{fontSize:"11px",color:"#b4c4b4"}}>34 · he/him</span>
                  <span style={{fontSize:"11px",color:"#d4e4d4"}}>·</span>
                  <span style={{fontSize:"11px",color:"#8aa88a"}}>{selected.dx}</span>
                  <span style={{fontSize:"11px",color:"#d4e4d4"}}>·</span>
                  <span style={{fontSize:"11px",color:"#8aa88a"}}>Session {selected.sessions}</span>
                  <span style={{fontSize:"11px",color:"#d4e4d4"}}>·</span>
                  <span style={{fontSize:"11px",color:"#8aa88a"}}>marcus@email.com</span>
                </div>
              </div>
              {/* Score badges */}
              <div style={{display:"flex",gap:"6px",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:"6px",padding:"5px 12px",borderRadius:"8px",background:"#f7f9f7",border:"1px solid #eaeeea"}}>
                  <span style={{fontSize:"10px",color:"#8aa88a",fontWeight:600}}>PHQ-9</span>
                  <span style={{fontFamily:"'Fraunces',serif",fontSize:"16px",fontWeight:700,color:selected.phq>=15?"#e57373":selected.phq>=10?"#f59e0b":"#4a7c59",lineHeight:1}}>{selected.phq}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:"6px",padding:"5px 12px",borderRadius:"8px",background:"#f7f9f7",border:"1px solid #eaeeea"}}>
                  <span style={{fontSize:"10px",color:"#8aa88a",fontWeight:600}}>GAD-7</span>
                  <span style={{fontFamily:"'Fraunces',serif",fontSize:"16px",fontWeight:700,color:"#4a7c59",lineHeight:1}}>{selected.gad}</span>
                </div>
                <div style={{padding:"5px 12px",borderRadius:"8px",background:selected.next.startsWith("Today")?"rgba(74,124,89,0.08)":"#f7f9f7",border:`1px solid ${selected.next.startsWith("Today")?"rgba(74,124,89,0.2)":"#eaeeea"}`}}>
                  <div style={{fontSize:"9px",color:"#8aa88a",fontWeight:600,lineHeight:1,marginBottom:"2px"}}>Next</div>
                  <div style={{fontSize:"11px",fontWeight:700,color:selected.next.startsWith("Today")?"#4a7c59":"#1a2e1a",lineHeight:1}}>{selected.next}</div>
                </div>
              </div>
            </div>

            {/* TWO COLUMNS */}
            <div style={{display:"grid",gridTemplateColumns:"260px 1fr",flex:1,overflow:"hidden"}}>

              {/* LEFT RAIL — quiet, no card borders */}
              <div style={{borderRight:"1px solid #eaeeea",overflow:"auto",background:"white",padding:"24px 20px"}}>

                {/* PHQ chart */}
                <div style={{marginBottom:"24px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"10px"}}>
                    <span style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px"}}>PHQ-9 history</span>
                    <span style={{fontSize:"10px",color:"#4a7c59",fontWeight:600}}>↓{selected.phqTrend[0]-selected.phq} pts</span>
                  </div>
                  <div style={{display:"flex",alignItems:"flex-end",gap:"3px",height:48,marginBottom:"6px"}}>
                    {selected.phqTrend.map((s,i)=>(
                      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"2px"}}>
                        <div style={{width:"100%",borderRadius:"2px 2px 0 0",height:`${(s/27)*44}px`,background:i===selected.phqTrend.length-1?"#4a7c59":s>=15?"rgba(229,115,115,0.3)":s>=10?"rgba(245,158,11,0.3)":"rgba(74,124,89,0.2)"}}/>
                        <span style={{fontSize:"7px",color:"#c4d4c4"}}>{s}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",borderTop:"1px solid #f0f4f0",paddingTop:"8px",gap:"0"}}>
                    {[{l:"Intake",v:selected.phqTrend[0],c:"#e57373"},{l:"Now",v:selected.phq,c:"#4a7c59"},{l:"Sessions",v:selected.sessions,c:"#1a2e1a"},{l:"Streak",v:`${selected.streak}w`,c:"#1a2e1a"}].map((s,i)=>(
                      <div key={i} style={{flex:1,textAlign:"center"}}>
                        <div style={{fontSize:"9px",color:"#aabcaa",marginBottom:"2px"}}>{s.l}</div>
                        <div style={{fontFamily:"'Fraunces',serif",fontSize:"15px",fontWeight:700,color:s.c}}>{s.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{height:"1px",background:"#f0f4f0",marginBottom:"24px"}}/>

                {/* Patient details */}
                <div style={{marginBottom:"24px"}}>
                  <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"12px"}}>Details</div>
                  {[
                    {l:"DOB",v:"Mar 4, 1991 · 34"},
                    {l:"Insurance",v:"Self-pay"},
                    {l:"Phone",v:"(555) 204-1182"},
                    {l:"Emergency",v:"Claire Webb"},
                    {l:"Since",v:"Jan 14, 2025"},
                  ].map((f,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",gap:"8px",marginBottom:"7px"}}>
                      <span style={{fontSize:"11px",color:"#aabcaa",flexShrink:0}}>{f.l}</span>
                      <span style={{fontSize:"11px",color:"#4a6741",textAlign:"right",fontWeight:500}}>{f.v}</span>
                    </div>
                  ))}
                </div>

                <div style={{height:"1px",background:"#f0f4f0",marginBottom:"24px"}}/>

                {/* Exercises */}
                <div>
                  <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"12px"}}>Exercises this week</div>
                  {selected.exercisesDone.map((e,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"7px"}}>
                      <span style={{fontSize:"12px",color:"#1a2e1a"}}>{e}</span>
                      <span style={{fontSize:"10px",color:"#4a7c59",fontWeight:600}}>✓</span>
                    </div>
                  ))}
                  {selected.exercisesSkipped.map((e,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"7px"}}>
                      <span style={{fontSize:"12px",color:"#c4d4c4"}}>{e}</span>
                      <span style={{fontSize:"10px",color:"#d4e4d4"}}>—</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT — live session */}
              <div style={{overflow:"auto",background:"#f7f9f7",display:"flex",flexDirection:"column"}}>

                {/* Sticky capture bar */}
                <div style={{position:"sticky",top:0,zIndex:10,background:"rgba(247,249,247,0.96)",backdropFilter:"blur(8px)",borderBottom:"1px solid #eaeeea",padding:"9px 24px",display:"flex",alignItems:"center",gap:"8px",flexShrink:0}}>
                  <span style={{fontSize:"10px",color:"#aabcaa",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",marginRight:"4px"}}>Capture</span>
                  {[{icon:"🎙",label:"Session note"},{icon:"📋",label:"Treatment plan"},{icon:"⚑",label:"Flag"}].map((b,i)=>(
                    <button key={i} style={{display:"flex",alignItems:"center",gap:"5px",padding:"5px 13px",borderRadius:"16px",border:"1.5px solid #dde8dd",background:"white",color:"#4a6741",fontSize:"11px",fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{b.icon} {b.label}</button>
                  ))}
                  <div style={{flex:1}}/>
                  <span style={{fontSize:"11px",color:"#b4c4b4"}}>{selected.next}</span>
                </div>

                <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:"16px"}}>

                  {/* AI Brief — hero, most visual weight */}
                  <div style={{background:"#1a2e1a",borderRadius:"14px",padding:"22px",position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",top:-24,right:-24,width:100,height:100,borderRadius:"50%",background:"rgba(111,166,125,0.07)"}}/>
                    <div style={{fontSize:"9px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"12px"}}>✦ AI Session Brief</div>
                    <p style={{fontSize:"13px",color:"rgba(255,255,255,0.8)",lineHeight:1.75,margin:"0 0 16px"}}>{selected.aiNarrative}</p>
                    <div style={{borderLeft:"2px solid #4a7c59",paddingLeft:"12px",marginBottom:"14px"}}>
                      <p style={{fontSize:"12px",color:"rgba(255,255,255,0.55)",lineHeight:1.65,margin:0,fontStyle:"italic"}}>{selected.voiceQuote}</p>
                    </div>
                    <div style={{display:"flex",gap:"8px",alignItems:"flex-start",background:"rgba(255,255,255,0.05)",borderRadius:"8px",padding:"10px 12px"}}>
                      <span style={{fontSize:"11px",color:"#6fa67d",flexShrink:0}}>◈</span>
                      <p style={{fontSize:"12px",color:"rgba(255,255,255,0.55)",margin:0,lineHeight:1.6}}>{selected.aiSuggestedFocus}</p>
                    </div>
                  </div>

                  {/* Voice tools */}
                  <ProviderVoiceTools patient={selected}/>

                  {/* Mood + themes side by side */}
                  <div style={{background:"white",borderRadius:"12px",padding:"18px 20px",border:"1px solid #eaeeea",display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:"20px",alignItems:"start"}}>
                    <div>
                      <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"10px"}}>Mood this week</div>
                      <div style={{display:"flex",gap:"4px"}}>
                        {["M","T","W","T","F","S","S"].map((d,i)=>(
                          <div key={i} style={{flex:1,textAlign:"center"}}>
                            <div style={{height:30,borderRadius:"5px",background:selected.moodWeek[i]!==null?MOODS[selected.moodWeek[i]].bg:"#f7f9f7",border:`1px solid ${selected.moodWeek[i]!==null?MOODS[selected.moodWeek[i]].color+"33":"#eaeeea"}`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"3px"}}>
                              <span style={{fontSize:"12px"}}>{selected.moodWeek[i]!==null?MOODS[selected.moodWeek[i]].emoji:"·"}</span>
                            </div>
                            <span style={{fontSize:"8px",color:"#b4c4b4"}}>{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{width:"1px",background:"#f0f4f0",alignSelf:"stretch"}}/>
                    <div>
                      <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"10px"}}>Key themes</div>
                      {selected.aiThemes.map((t,i)=>(
                        <div key={i} style={{display:"flex",gap:"7px",alignItems:"center",marginBottom:"7px"}}>
                          <div style={{width:3,height:3,borderRadius:"50%",background:"#6fa67d",flexShrink:0}}/>
                          <span style={{fontSize:"12px",color:"#4a6741",lineHeight:1.4}}>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Session prep — 3 columns */}
                  <div style={{background:"white",borderRadius:"12px",padding:"18px 20px",border:"1px solid #eaeeea"}}>
                    <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"14px"}}>Session prep</div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"16px"}}>
                      {[
                        {label:"What went well",val:selected.prepAnswers.well,dot:"#4a7c59"},
                        {label:"What was hard",val:selected.prepAnswers.hard,dot:"#f59e0b"},
                        {label:"Wants to focus on",val:selected.prepAnswers.focus,dot:"#7986cb"},
                      ].map((a,i)=>(
                        <div key={i}>
                          <div style={{display:"flex",alignItems:"center",gap:"5px",marginBottom:"6px"}}>
                            <div style={{width:3,height:10,borderRadius:"2px",background:a.dot}}/>
                            <span style={{fontSize:"10px",color:"#8aa88a",fontWeight:600}}>{a.label}</span>
                          </div>
                          <p style={{fontSize:"12px",color:a.val==="—"?"#d4e4d4":"#1a2e1a",lineHeight:1.6,margin:0}}>{a.val}</p>
                        </div>
                      ))}
                    </div>
                    {selected.followUpExchange && (
                      <div style={{marginTop:"14px",paddingTop:"14px",borderTop:"1px solid #f0f4f0"}}>
                        <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:600,marginBottom:"5px",textTransform:"uppercase",letterSpacing:"0.5px"}}>From AI follow-up</div>
                        <p style={{fontSize:"12px",color:"#4a6741",lineHeight:1.65,margin:0,fontStyle:"italic"}}>"{selected.followUpExchange}"</p>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>

        ) : (
          /* ══ OVERVIEW ══ */
          <div style={{overflow:"auto",padding:"28px 32px"}}>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"28px"}}>
              <div>
                <h1 style={{fontFamily:"'Fraunces',serif",fontSize:"22px",color:"#1a2e1a",margin:"0 0 3px",fontWeight:700,letterSpacing:"-0.5px"}}>Good afternoon, Dr. Rivera</h1>
                <p style={{color:"#8aa88a",margin:0,fontSize:"12px"}}>Wednesday, March 11 · 2 sessions today</p>
              </div>
              <button style={{padding:"8px 16px",borderRadius:"9px",border:"none",background:"#1a2e1a",color:"white",fontWeight:600,cursor:"pointer",fontSize:"12px",fontFamily:"'DM Sans',sans-serif"}}>+ New patient</button>
            </div>

            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px",marginBottom:"24px"}}>
              {[{l:"Active patients",v:"24",s:"↓ improving"},{l:"Avg PHQ-9",v:"8.2",s:"across panel"},{l:"Check-in rate",v:"91%",s:"this week"},{l:"Today",v:"2",s:"sessions"}].map(s=>(
                <div key={s.l} style={{background:"white",borderRadius:"10px",padding:"14px 16px",border:"1px solid #eaeeea"}}>
                  <div style={{fontSize:"10px",color:"#aabcaa",fontWeight:600,marginBottom:"6px",textTransform:"uppercase",letterSpacing:"0.5px"}}>{s.l}</div>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:"26px",color:"#1a2e1a",fontWeight:700,lineHeight:1,marginBottom:"3px"}}>{s.v}</div>
                  <div style={{fontSize:"10px",color:"#6fa67d"}}>{s.s}</div>
                </div>
              ))}
            </div>

            {/* Alert */}
            {alerts.map(p=>(
              <div key={p.name} onClick={()=>setActivePatient(p.name)} style={{background:"white",borderRadius:"10px",padding:"12px 18px",marginBottom:"18px",border:"1.5px solid rgba(229,115,115,0.2)",cursor:"pointer",display:"flex",gap:"10px",alignItems:"center"}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#e57373",flexShrink:0}}/>
                <span style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a",marginRight:"6px"}}>{p.name}</span>
                <span style={{fontSize:"12px",color:"#9a8a8a",flex:1}}>{p.alertMsg}</span>
                <span style={{fontSize:"12px",color:"#e57373",fontWeight:600,flexShrink:0}}>Open →</span>
              </div>
            ))}

            {/* Today */}
            <div style={{marginBottom:"24px"}}>
              <div style={{fontSize:"10px",color:"#aabcaa",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"12px"}}>Today</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
                {today.map(p=>(
                  <div key={p.name} onClick={()=>setActivePatient(p.name)} style={{background:"#1a2e1a",borderRadius:"12px",padding:"18px 20px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",top:-16,right:-16,width:70,height:70,borderRadius:"50%",background:"rgba(111,166,125,0.09)"}}/>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
                      <div>
                        <div style={{fontSize:"9px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"4px"}}>✦ {p.next}</div>
                        <div style={{fontFamily:"'Fraunces',serif",color:"white",fontSize:"16px",fontWeight:700,letterSpacing:"-0.3px"}}>{p.name}</div>
                        <div style={{fontSize:"10px",color:"rgba(255,255,255,0.3)",marginTop:"2px"}}>Session {p.sessions} · {p.dx}</div>
                      </div>
                      <div style={{textAlign:"right",flexShrink:0}}>
                        <div style={{fontFamily:"'Fraunces',serif",fontSize:"22px",fontWeight:700,color:p.phq>=15?"#e57373":p.phq>=10?"#ffb74d":"#81c784",lineHeight:1}}>{p.phq}</div>
                        <div style={{fontSize:"9px",color:"rgba(255,255,255,0.25)"}}>PHQ-9</div>
                      </div>
                    </div>
                    <p style={{fontSize:"12px",color:"rgba(255,255,255,0.5)",lineHeight:1.65,margin:"0 0 10px"}}>{p.aiNarrative.slice(0,110)}...</p>
                    <div style={{borderLeft:"2px solid #4a7c59",paddingLeft:"9px",marginBottom:"10px"}}>
                      <p style={{fontSize:"11px",color:"rgba(255,255,255,0.42)",margin:0,fontStyle:"italic"}}>{p.voiceQuote.slice(0,75)}...</p>
                    </div>
                    <div style={{display:"flex",gap:"5px",flexWrap:"wrap"}}>
                      {p.aiThemes.slice(0,2).map((t,i)=>(
                        <span key={i} style={{padding:"2px 8px",borderRadius:"10px",background:"rgba(255,255,255,0.06)",color:"rgba(255,255,255,0.45)",fontSize:"10px"}}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming — table rows */}
            <div>
              <div style={{fontSize:"10px",color:"#aabcaa",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:"12px"}}>Upcoming</div>
              <div style={{background:"white",borderRadius:"10px",border:"1px solid #eaeeea",overflow:"hidden"}}>
                {upcoming.map((p,i)=>(
                  <div key={p.name} onClick={()=>setActivePatient(p.name)} style={{padding:"12px 18px",cursor:"pointer",display:"flex",gap:"12px",alignItems:"center",borderBottom:i<upcoming.length-1?"1px solid #f5f7f5":"none"}}>
                    <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <span style={{color:"white",fontSize:"10px",fontWeight:700}}>{p.initials}</span>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"baseline",gap:"8px"}}>
                        <span style={{fontSize:"13px",fontWeight:600,color:"#1a2e1a"}}>{p.name}</span>
                        <span style={{fontSize:"11px",color:"#aabcaa"}}>{p.next}</span>
                      </div>
                      <div style={{fontSize:"11px",color:"#7a9a7a",marginTop:"1px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.aiThemes[0]}</div>
                    </div>
                    <div style={{display:"flex",gap:"8px",alignItems:"center",flexShrink:0}}>
                      <span style={{fontSize:"10px",color:"#aabcaa"}}>{p.streak}wk 🔥</span>
                      <span style={{fontSize:"10px",color:"#aabcaa"}}>{p.checkinsThisWeek}/7</span>
                      <div style={{padding:"3px 9px",borderRadius:"6px",background:p.phq>=15?"rgba(229,115,115,0.08)":p.phq>=10?"rgba(245,158,11,0.08)":"rgba(74,124,89,0.08)",color:p.phq>=15?"#e57373":p.phq>=10?"#f59e0b":"#4a7c59",fontSize:"11px",fontWeight:700}}>PHQ {p.phq}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function Landing({ onFlow }) {
  const [email, setEmail] = useState("");
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{minHeight:"100vh",background:"#f7f9f7",fontFamily:"'DM Sans',sans-serif",overflowX:"hidden"}}>

      {/* ── NAV ── */}
      <nav style={{
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0 48px",height:64,
        background:"rgba(247,249,247,0.92)",backdropFilter:"blur(16px)",
        borderBottom:"1px solid rgba(26,46,26,0.07)",
        position:"sticky",top:0,zIndex:50
      }}>
        <div style={{display:"flex",alignItems:"center",gap:"9px"}}>
          <div style={{width:30,height:30,borderRadius:"9px",background:"#1a2e1a",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#a5d6a7",fontSize:"13px",fontWeight:700}}>C</span>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:"17px",fontWeight:700,color:"#1a2e1a",letterSpacing:"-0.3px"}}>Clearway</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
          <button onClick={()=>onFlow("provider")} style={{padding:"8px 16px",borderRadius:"8px",border:"none",background:"transparent",color:"#4a6741",fontWeight:500,cursor:"pointer",fontSize:"14px"}}>See a demo</button>
          <button onClick={()=>onFlow("onboarding")} style={{
            padding:"9px 20px",borderRadius:"9px",border:"none",
            background:"#1a2e1a",color:"white",fontWeight:600,cursor:"pointer",fontSize:"14px",
            letterSpacing:"-0.1px"
          }}>Start free →</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"96px 48px 80px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"80px",alignItems:"center"}}>

        {/* LEFT: Copy */}
        <div>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:"7px",
            background:"rgba(74,124,89,0.08)",borderRadius:"20px",
            padding:"5px 13px 5px 9px",marginBottom:"32px",
            border:"1px solid rgba(74,124,89,0.18)"
          }}>
            <span style={{width:6,height:6,borderRadius:"50%",background:"#4a7c59",display:"inline-block",flexShrink:0}}/>
            <span style={{fontSize:"12px",color:"#3d6b4a",fontWeight:600,letterSpacing:"0.1px"}}>Free for solo practitioners — no credit card</span>
          </div>

          <h1 style={{
            fontSize:"clamp(36px,4.2vw,54px)",
            fontFamily:"'Fraunces',serif",
            color:"#1a2e1a",
            lineHeight:1.1,
            margin:"0 0 10px",
            fontWeight:700,
            letterSpacing:"-1.5px"
          }}>
            Know your patients<br/>between sessions.
          </h1>

          <p style={{
            fontSize:"clamp(17px,2vw,20px)",
            color:"#4a7c59",
            lineHeight:1.4,
            maxWidth:420,
            margin:"0 0 20px",
            fontWeight:500,
            letterSpacing:"-0.2px"
          }}>
            Not just during them.
          </p>

          <p style={{
            fontSize:"16px",color:"#6a8a6a",lineHeight:1.7,
            maxWidth:400,margin:"0 0 36px",fontWeight:400
          }}>
            Mood check-ins, session prep, and PHQ-9 outcomes — built around the relationship, not the session.
          </p>

          {/* Email capture */}
          <div style={{display:"flex",gap:"8px",marginBottom:"10px",maxWidth:420}}>
            <input
              value={email}
              onChange={e=>setEmail(e.target.value)}
              placeholder="your@practice.com"
              style={{
                flex:1,padding:"13px 16px",borderRadius:"10px",
                border:"1.5px solid #d4e4d4",fontSize:"15px",
                fontFamily:"'DM Sans',sans-serif",color:"#1a2e1a",
                outline:"none",background:"white",
                boxSizing:"border-box"
              }}
            />
            <button onClick={()=>onFlow("onboarding")} style={{
              padding:"13px 22px",borderRadius:"10px",border:"none",
              background:"#1a2e1a",color:"white",
              fontWeight:700,cursor:"pointer",fontSize:"14px",
              whiteSpace:"nowrap",flexShrink:0,letterSpacing:"-0.1px"
            }}>Start Free in Under 3 Minutes →</button>
          </div>

          <div style={{display:"flex",gap:"20px",alignItems:"center"}}>
            {["No credit card","Set up in under 3 minutes","HIPAA-compliant"].map((t,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"5px"}}>
                <span style={{color:"#4a7c59",fontSize:"13px"}}>✓</span>
                <span style={{fontSize:"12px",color:"#7a9a7a",fontWeight:500}}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Single focused product mockup */}
        <div style={{position:"relative"}}>
          {/* Subtle background glow */}
          <div style={{
            position:"absolute",inset:-40,
            background:"radial-gradient(ellipse at 60% 40%, rgba(74,124,89,0.12) 0%, transparent 70%)",
            pointerEvents:"none"
          }}/>

          {/* Provider session prep card — the hero product moment */}
          <div style={{
            background:"#1a2e1a",borderRadius:"20px",padding:"24px",
            boxShadow:"0 32px 80px rgba(26,46,26,0.22), 0 8px 24px rgba(26,46,26,0.12)",
            position:"relative",zIndex:1
          }}>
            {/* Header */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
              <div>
                <div style={{fontSize:"10px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.2px",marginBottom:"4px"}}>✦ AI Session Prep — 2:00 PM today</div>
                <div style={{fontFamily:"'Fraunces',serif",color:"white",fontSize:"20px",fontWeight:700,letterSpacing:"-0.3px"}}>Marcus Webb</div>
                <div style={{fontSize:"12px",color:"rgba(255,255,255,0.4)",marginTop:"2px"}}>Session 13 · MDD, recurrent</div>
              </div>
              <div style={{width:40,height:40,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{color:"white",fontSize:"13px",fontWeight:700}}>MW</span>
              </div>
            </div>

            {/* Clinical summary */}
            <div style={{
              background:"rgba(255,255,255,0.05)",borderRadius:"12px",
              padding:"14px 16px",marginBottom:"16px",
              border:"1px solid rgba(255,255,255,0.07)"
            }}>
              <div style={{fontSize:"13px",color:"rgba(255,255,255,0.75)",lineHeight:1.65}}>
                PHQ-9 at <strong style={{color:"#81c784"}}>4 (minimal)</strong> — down from 18. GAD-7 at <strong style={{color:"#81c784"}}>3</strong>. Marcus noted sleep improvement in today's check-in. Consider discussing maintenance phase.
              </div>
            </div>

            {/* Stat row */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"8px",marginBottom:"16px"}}>
              {[{l:"PHQ-9",v:"4",sub:"Minimal",good:true},{l:"GAD-7",v:"3",sub:"Minimal",good:true},{l:"Streak",v:"8wk",sub:"Check-ins"},{l:"Sessions",v:"13",sub:"Completed"}].map(s=>(
                <div key={s.l} style={{
                  background:"rgba(255,255,255,0.05)",borderRadius:"10px",
                  padding:"10px 12px",textAlign:"center",
                  border:"1px solid rgba(255,255,255,0.06)"
                }}>
                  <div style={{fontSize:"10px",color:"rgba(255,255,255,0.35)",fontWeight:600,letterSpacing:"0.5px",marginBottom:"3px"}}>{s.l}</div>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:"20px",color:s.good?"#81c784":"white",fontWeight:700,lineHeight:1}}>{s.v}</div>
                  <div style={{fontSize:"10px",color:"rgba(255,255,255,0.3)",marginTop:"2px"}}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Patient pre-session notes */}
            <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:"14px"}}>
              <div style={{fontSize:"10px",color:"rgba(255,255,255,0.3)",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"10px"}}>Patient's pre-session notes</div>
              {[
                {q:"What went well?",a:"Sleep has been much better this week."},
                {q:"What was hard?",a:"Work stress on Wednesday — felt anxious."},
              ].map(n=>(
                <div key={n.q} style={{marginBottom:"8px"}}>
                  <div style={{fontSize:"11px",color:"rgba(255,255,255,0.3)",marginBottom:"2px"}}>{n.q}</div>
                  <div style={{fontSize:"13px",color:"rgba(255,255,255,0.75)"}}>{n.a}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating patient check-in card */}
          <div style={{
            position:"absolute",top:-24,left:-36,
            background:"white",borderRadius:"14px",padding:"12px 16px",
            boxShadow:"0 8px 32px rgba(0,0,0,0.10)",
            border:"1px solid rgba(0,0,0,0.06)",
            display:"flex",alignItems:"center",gap:"10px",
            zIndex:2,minWidth:210
          }}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"rgba(102,187,106,0.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{fontSize:"16px"}}>🌿</span>
            </div>
            <div>
              <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:600,marginBottom:"1px"}}>Today's check-in</div>
              <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
                <span style={{fontSize:"13px",fontWeight:700,color:"#1a2e1a"}}>Good</span>
                <span style={{fontSize:"11px",color:"#8aa88a"}}>· Slept 7hrs · No notes</span>
                <span style={{marginLeft:"auto",fontSize:"11px",color:"#4a7c59",fontWeight:700}}>✓ Done</span>
              </div>
            </div>
          </div>

          {/* Floating PHQ-9 notification */}
          <div style={{
            position:"absolute",bottom:-20,right:-24,
            background:"white",borderRadius:"12px",padding:"10px 14px",
            boxShadow:"0 8px 24px rgba(0,0,0,0.09)",
            border:"1px solid rgba(0,0,0,0.06)",
            display:"flex",alignItems:"center",gap:"10px",
            zIndex:2
          }}>
            <div style={{width:28,height:28,borderRadius:"8px",background:"rgba(74,124,89,0.1)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{fontSize:"13px"}}>◇</span>
            </div>
            <div>
              <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a",lineHeight:1.2}}>PHQ-9 completed</div>
              <div style={{fontSize:"11px",color:"#4a7c59",fontWeight:600}}>Score: 4 · Minimal ↓</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SOCIAL PROOF STRIP ── */}
      <div style={{borderTop:"1px solid rgba(26,46,26,0.07)",borderBottom:"1px solid rgba(26,46,26,0.07)",padding:"28px 48px",background:"white"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"center",gap:"48px",flexWrap:"wrap"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"14px",maxWidth:340}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"2px"}}>
              <span style={{color:"white",fontSize:"12px",fontWeight:700}}>JL</span>
            </div>
            <div>
              <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.6,fontStyle:"italic",marginBottom:"6px"}}>"I finally feel connected to my patients between sessions. They show up prepared and so do I."</div>
              <div style={{fontSize:"12px",color:"#8aa88a",fontWeight:500}}>LCSW · Solo practice · New York</div>
            </div>
          </div>
          <div style={{width:"1px",height:48,background:"rgba(26,46,26,0.08)",flexShrink:0}}/>
          <div style={{display:"flex",alignItems:"flex-start",gap:"14px",maxWidth:340}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#6fa67d,#a5d6a7)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"2px"}}>
              <span style={{color:"white",fontSize:"12px",fontWeight:700}}>MR</span>
            </div>
            <div>
              <div style={{fontSize:"14px",color:"#1a2e1a",lineHeight:1.6,fontStyle:"italic",marginBottom:"6px"}}>"My PHQ-9 completion rate went from 40% to 94% in the first month. Patients just do it."</div>
              <div style={{fontSize:"12px",color:"#8aa88a",fontWeight:500}}>LPC · Group practice · Austin</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PATIENT EXPERIENCE ── */}
      <div style={{background:"#1a2e1a",padding:"96px 48px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>

          {/* Header */}
          <div style={{textAlign:"center",marginBottom:"72px"}}>
            <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"20px"}}>The patient experience</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,4vw,48px)",color:"white",fontWeight:700,letterSpacing:"-1px",lineHeight:1.1,margin:"0 0 12px"}}>
              Most therapy platforms<br/>give patients a portal.
            </h2>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,4vw,48px)",color:"#6fa67d",fontWeight:700,letterSpacing:"-1px",lineHeight:1.1,fontStyle:"italic",margin:"0 0 24px"}}>
              Clearway gives them a companion.
            </h2>
            <p style={{fontSize:"16px",color:"rgba(255,255,255,0.5)",maxWidth:520,margin:"0 auto",lineHeight:1.7}}>
              The work continues between sessions. Patients check in daily, complete exercises you assign, and prep for each appointment — so you walk in already knowing where they are.
            </p>
          </div>

          {/* Split: phone left, content right */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"80px",alignItems:"center",marginBottom:"64px"}}>

            {/* LEFT: Phone mockup */}
            <div style={{position:"relative",display:"flex",justifyContent:"center"}}>
              <div style={{
                position:"absolute",inset:-40,
                background:"radial-gradient(ellipse at 50% 50%, rgba(111,166,125,0.15) 0%, transparent 70%)",
                pointerEvents:"none"
              }}/>
              {/* Phone frame */}
              <div style={{
                width:280,borderRadius:"36px",
                background:"#4a4a4a",
                padding:"10px",
                boxShadow:"0 40px 80px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2)",
                position:"relative",zIndex:1
              }}>
                {/* Notch */}
                <div style={{position:"absolute",top:10,left:"50%",transform:"translateX(-50%)",width:80,height:6,background:"#4a4a4a",borderRadius:"4px",zIndex:3}}/>
                {/* Screen */}
                <div style={{borderRadius:"28px",background:"#ffffff",overflow:"hidden",minHeight:540}}>
                  {/* Status bar */}
                  <div style={{padding:"14px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:"11px",color:"#6a8a6a",fontWeight:600}}>9:41</span>
                    <span style={{fontSize:"11px",color:"#6a8a6a"}}>●●●</span>
                  </div>
                  {/* App header */}
                  <div style={{padding:"10px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{fontSize:"10px",color:"#6a8a6a",fontWeight:500}}>Wednesday</div>
                      <div style={{fontFamily:"'Fraunces',serif",fontSize:"15px",color:"#1a2e1a",fontWeight:700}}>Good afternoon, Marcus.</div>
                    </div>
                    <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#4a7c59,#6fa67d)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{color:"white",fontSize:"10px",fontWeight:700}}>MW</span>
                    </div>
                  </div>
                  {/* Streak card */}
                  <div style={{margin:"12px 12px 0",background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:"16px",padding:"14px"}}>
                    <div style={{fontSize:"9px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"4px"}}>Weekly streak</div>
                    <div style={{display:"flex",alignItems:"baseline",gap:"4px",marginBottom:"8px"}}>
                      <span style={{fontSize:"32px",fontFamily:"'Fraunces',serif",fontWeight:700,color:"white",lineHeight:1}}>8</span>
                      <span style={{fontSize:"12px",color:"rgba(255,255,255,0.5)"}}>weeks 🔥</span>
                    </div>
                    <div style={{display:"flex",gap:"4px"}}>
                      {["M","T","W","T","F","S","S"].map((d,i)=>(
                        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"2px"}}>
                          <div style={{width:"100%",height:4,borderRadius:"2px",background:i<6?"#6fa67d":"rgba(255,255,255,0.1)"}}/>
                          <span style={{fontSize:"7px",color:"rgba(255,255,255,0.3)"}}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Check-in card */}
                  <div style={{margin:"8px 12px 0",background:"white",borderRadius:"14px",padding:"12px",border:"1px solid #e8f0e8",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
                      <div style={{width:32,height:32,borderRadius:"10px",background:"rgba(255,183,77,0.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"14px"}}>☀️</div>
                      <div>
                        <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a"}}>How are you today?</div>
                        <div style={{fontSize:"10px",color:"#8aa88a"}}>30 seconds</div>
                      </div>
                    </div>
                    <div style={{padding:"3px 8px",borderRadius:"6px",background:"rgba(255,183,77,0.12)",color:"#b87a00",fontSize:"9px",fontWeight:700}}>Due</div>
                  </div>
                  {/* PHQ card */}
                  <div style={{margin:"8px 12px 0",background:"white",borderRadius:"14px",padding:"12px",border:"1px solid #e8f0e8"}}>
                    <div style={{fontSize:"9px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:"4px"}}>PHQ-9 Progress</div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div style={{fontFamily:"'Fraunces',serif",fontSize:"22px",color:"#1a2e1a",fontWeight:700,lineHeight:1}}>4 <span style={{fontSize:"11px",color:"#4a7c59",fontWeight:500}}>minimal</span></div>
                      <div style={{fontSize:"10px",color:"#4a7c59",fontWeight:600}}>↓ 14 pts</div>
                    </div>
                    <div style={{marginTop:"8px",padding:"8px 10px",borderRadius:"8px",background:"rgba(74,124,89,0.06)",border:"1px solid rgba(74,124,89,0.12)"}}>
                      <div style={{fontSize:"10px",color:"#4a6741",lineHeight:1.4}}>3 weeks in the minimal range. Real progress. 🌿</div>
                    </div>
                  </div>
                  {/* Exercise card */}
                  <div style={{margin:"8px 12px 12px",background:"white",borderRadius:"14px",padding:"12px",border:"1px solid #e8f0e8",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",gap:"10px",alignItems:"center"}}>
                      <div style={{width:32,height:32,borderRadius:"10px",background:"rgba(74,124,89,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"14px",color:"#a5d6a7",fontWeight:700}}>◈</div>
                      <div>
                        <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a"}}>Box Breathing</div>
                        <div style={{fontSize:"10px",color:"#8aa88a"}}>Assigned · 4 min</div>
                      </div>
                    </div>
                    <div style={{padding:"5px 10px",borderRadius:"8px",background:"rgba(74,124,89,0.1)",color:"#4a7c59",fontSize:"10px",fontWeight:700}}>Start</div>
                  </div>
                </div>
              </div>

              {/* Floating session prep badge */}
              <div style={{position:"absolute",top:40,right:-16,background:"white",borderRadius:"12px",padding:"10px 14px",boxShadow:"0 8px 24px rgba(0,0,0,0.12)",border:"1px solid rgba(0,0,0,0.06)",zIndex:2,minWidth:156}}>
                <div style={{fontSize:"10px",color:"#8aa88a",fontWeight:600,marginBottom:"4px"}}>Session prep sent ✓</div>
                <div style={{fontSize:"12px",fontWeight:700,color:"#1a2e1a"}}>Dr. Rivera is ready</div>
                <div style={{fontSize:"11px",color:"#4a7c59",marginTop:"2px"}}>Today 2:00 PM</div>
              </div>

              {/* Floating streak badge */}
              <div style={{position:"absolute",bottom:60,left:-20,background:"white",borderRadius:"12px",padding:"10px 14px",boxShadow:"0 8px 24px rgba(0,0,0,0.15)",border:"1px solid rgba(0,0,0,0.06)",zIndex:2}}>
                <div style={{fontSize:"10px",color:"#4a7c59",fontWeight:600,marginBottom:"2px"}}>8-week streak 🔥</div>
                <div style={{fontSize:"11px",color:"#6a8a6a"}}>Longest ever</div>
              </div>
            </div>

            {/* RIGHT: Stats + 4 feature cards */}
            <div>
              {/* Stats */}
              <div style={{display:"flex",flexDirection:"column",gap:"20px",marginBottom:"36px"}}>
                {[
                  {stat:"94%",desc:"PHQ-9 completion rate — up from the industry average of 40%"},
                  {stat:"8 wks",desc:"average patient streak — they open it every day"},
                  {stat:"30 sec",desc:"daily check-in time. Patients actually do it"},
                ].map((s,i)=>(
                  <div key={i} style={{display:"flex",gap:"20px",alignItems:"flex-start"}}>
                    <div style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#6fa67d",fontWeight:700,minWidth:72,lineHeight:1}}>{s.stat}</div>
                    <div style={{fontSize:"14px",color:"rgba(255,255,255,0.55)",lineHeight:1.5,paddingTop:"6px"}}>{s.desc}</div>
                  </div>
                ))}
              </div>

              {/* 4 feature pills */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"32px"}}>
                {[
                  {icon:"🌤",title:"Daily check-in",desc:"Mood, sleep, one note. 30 seconds."},
                  {icon:"🔥",title:"Streaks & milestones",desc:"Progress that patients actually feel."},
                  {icon:"◈",title:"Assigned exercises",desc:"You assign, they complete, you see it."},
                  {icon:"🗓",title:"Session prep",desc:"No more 8 minutes of catching up."},
                ].map((f,i)=>(
                  <div key={i} style={{background:"rgba(255,255,255,0.06)",borderRadius:"14px",padding:"16px",border:"1px solid rgba(255,255,255,0.08)"}}>
                    <div style={{fontSize:"18px",marginBottom:"8px",color:f.icon==="◈"?"#a5d6a7":undefined}}>{f.icon}</div>
                    <div style={{fontSize:"13px",fontWeight:700,color:"white",marginBottom:"4px"}}>{f.title}</div>
                    <div style={{fontSize:"12px",color:"rgba(255,255,255,0.45)",lineHeight:1.5}}>{f.desc}</div>
                  </div>
                ))}
              </div>

              <button onClick={()=>onFlow("home")} style={{
                padding:"13px 24px",borderRadius:"10px",
                border:"1px solid rgba(255,255,255,0.2)",
                background:"transparent",color:"rgba(255,255,255,0.8)",
                fontWeight:600,cursor:"pointer",fontSize:"14px",
                fontFamily:"'DM Sans',sans-serif"
              }}>See the patient experience →</button>
            </div>
          </div>
        </div>
      </div>

      {/* ── FEATURES 2x2 ── */}
      <div style={{background:"#f7f9f7",padding:"80px 48px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"56px"}}>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"36px",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"12px"}}>
              Built for how therapy works.
            </h2>
            <p style={{fontSize:"16px",color:"#6a8a6a",maxWidth:480,margin:"0 auto",lineHeight:1.65}}>
              Not a watered-down EHR. Not a generic PM tool. A platform designed around the weekly relationship.
            </p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"16px"}}>
            {[
              {tag:"For patients",icon:"🌿",iconColor:null,iconHover:null,title:"A companion app that extends care beyond the session",desc:"Daily mood check-ins, between-session exercises, and PHQ-9 progress visualized in a way that feels human — not clinical.",cta:"See patient view",flow:"home"},
              {tag:"For providers",icon:"◇",iconColor:"#4a7c59",iconHover:"#a5d6a7",title:"Outcomes before every session, automatically",desc:"PHQ-9 and GAD-7 auto-scored and charted. Session prep cards generated from check-in data. Ready when you sit down.",cta:"See provider view",flow:"provider"},
              {tag:"For your practice",icon:"✦",iconColor:"#4a7c59",iconHover:"#a5d6a7",title:"Self-serve setup in under 3 minutes",desc:"Invite patients by email. No IT, no onboarding call, no sales process. Free for solo practitioners, forever.",cta:"Start free",flow:"onboarding"},
              {tag:"For your records",icon:"◈",iconColor:"#4a7c59",iconHover:"#a5d6a7",title:"Outcomes exportable in one click",desc:"PHQ-9 and GAD-7 scores, mood trends, and session history — ready for referrals, supervision, or your own files.",cta:"See how it works",flow:"provider"},
            ].map((f,i)=>(
              <div key={i} onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)} onClick={()=>onFlow(f.flow)} style={{
                background:hovered===i?"#1a2e1a":"white",borderRadius:"20px",padding:"28px",
                border:hovered===i?"1px solid #1a2e1a":"1px solid #e8f0e8",
                cursor:"pointer",transition:"all 0.2s ease"
              }}>
                <div style={{fontSize:"11px",color:hovered===i?"#6fa67d":"#9ab09a",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"20px"}}>{f.tag}</div>
                <div style={{fontSize:"26px",marginBottom:"14px",color:f.iconColor?(hovered===i?f.iconHover:f.iconColor):undefined}}>{f.icon}</div>
                <div style={{fontSize:"16px",fontWeight:700,color:hovered===i?"white":"#1a2e1a",marginBottom:"10px",lineHeight:1.3,letterSpacing:"-0.2px"}}>{f.title}</div>
                <div style={{fontSize:"13px",color:hovered===i?"rgba(255,255,255,0.6)":"#6a8a6a",lineHeight:1.65,marginBottom:"24px"}}>{f.desc}</div>
                <div style={{fontSize:"13px",fontWeight:600,color:hovered===i?"#a5d6a7":"#4a7c59",display:"flex",alignItems:"center",gap:"4px"}}>{f.cta} <span>→</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PRICING ── */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"96px 48px"}}>
        <div style={{textAlign:"center",marginBottom:"56px"}}>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"36px",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"12px"}}>
            Start free. Grow when you're ready.
          </h2>
          <p style={{fontSize:"16px",color:"#6a8a6a",maxWidth:400,margin:"0 auto",lineHeight:1.65}}>
            No credit card. No sales call. No onboarding fee.
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px",marginBottom:"32px"}}>

          {/* Free */}
          <div style={{background:"white",borderRadius:"24px",padding:"32px",border:"1px solid #e8f0e8",display:"flex",flexDirection:"column"}}>
            <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"12px"}}>Free</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:"42px",color:"#1a2e1a",fontWeight:700,lineHeight:1,marginBottom:"4px"}}>$0</div>
            <div style={{fontSize:"13px",color:"#8aa88a",marginBottom:"24px"}}>forever · up to 10 patients</div>
            <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"28px",flex:1}}>
              {["Patients book themselves","Doxy or Zoom link in every reminder","Daily check-ins & session prep","PHQ-9 & GAD-7 auto-scored","In-app patient payments","Deterioration alerts","HIPAA compliant · BAA included"].map((f,i)=>(
                <div key={i} style={{display:"flex",gap:"9px",alignItems:"flex-start"}}>
                  <span style={{color:"#4a7c59",fontSize:"13px",flexShrink:0,marginTop:"1px"}}>✓</span>
                  <span style={{fontSize:"13px",color:"#4a6741",lineHeight:1.4}}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>onFlow("onboarding")} style={{
              width:"100%",padding:"13px",borderRadius:"12px",border:"1.5px solid #1a2e1a",
              background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",
              fontSize:"14px",fontFamily:"'DM Sans',sans-serif"
            }}>Start free →</button>
          </div>

          {/* Growth */}
          <div style={{background:"#1a2e1a",borderRadius:"24px",padding:"32px",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column"}}>
            <div style={{position:"absolute",top:18,right:18,background:"#6fa67d",borderRadius:"20px",padding:"3px 10px"}}>
              <span style={{fontSize:"10px",color:"#1a2e1a",fontWeight:700}}>Most popular</span>
            </div>
            <div style={{fontSize:"11px",color:"#6fa67d",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"12px"}}>Growth</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:"42px",color:"white",fontWeight:700,lineHeight:1,marginBottom:"4px"}}>$49</div>
            <div style={{fontSize:"13px",color:"rgba(255,255,255,0.4)",marginBottom:"24px"}}>/month · cancel anytime</div>
            <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"28px",flex:1}}>
              {["Everything in Free","Up to 25 patients","Invoice sends itself after each session","AI session note drafted automatically","AI dropout risk alerts","Custom reminder sequences","Exportable outcome reports PDF/CSV","AI progress summaries for patients","Priority email + chat support"].map((f,i)=>(
                <div key={i} style={{display:"flex",gap:"9px",alignItems:"flex-start"}}>
                  <span style={{color:"#6fa67d",fontSize:"13px",flexShrink:0,marginTop:"1px"}}>✓</span>
                  <span style={{fontSize:"13px",color:"rgba(255,255,255,0.75)",lineHeight:1.4}}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>onFlow("onboarding")} style={{
              width:"100%",padding:"13px",borderRadius:"12px",border:"none",
              background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",
              fontSize:"14px",fontFamily:"'DM Sans',sans-serif"
            }}>Start Free in Under 3 Minutes →</button>
          </div>

          {/* Teams */}
          <div style={{background:"white",borderRadius:"24px",padding:"32px",border:"1px solid #e8f0e8",display:"flex",flexDirection:"column"}}>
            <div style={{fontSize:"11px",color:"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"12px"}}>Teams</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:"42px",color:"#1a2e1a",fontWeight:700,lineHeight:1,marginBottom:"4px"}}>$149</div>
            <div style={{fontSize:"13px",color:"#8aa88a",marginBottom:"24px"}}>/seat/month · min 3 seats</div>
            <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"28px",flex:1}}>
              {["Everything in Growth","Unlimited patients","EHR integration — one-way & bidirectional","25 custom forms built by Clearway","Compliance downloads + audit trail","AI data scientist for your practice","Cross-provider alerts & dashboards","Dedicated account manager","ROI guarantee"].map((f,i)=>(
                <div key={i} style={{display:"flex",gap:"9px",alignItems:"flex-start"}}>
                  <span style={{color:"#4a7c59",fontSize:"13px",flexShrink:0,marginTop:"1px"}}>✓</span>
                  <span style={{fontSize:"13px",color:"#4a6741",lineHeight:1.4}}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>onFlow("pricing")} style={{
              width:"100%",padding:"13px",borderRadius:"12px",border:"1.5px solid #1a2e1a",
              background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",
              fontSize:"14px",fontFamily:"'DM Sans',sans-serif"
            }}>Contact us →</button>
          </div>
        </div>

        <div style={{textAlign:"center"}}>
          <span
            onClick={()=>onFlow("pricing")}
            style={{fontSize:"14px",color:"#4a7c59",fontWeight:600,cursor:"pointer",textDecoration:"underline",textUnderlineOffset:"3px"}}
          >See full feature comparison →</span>
        </div>
      </div>

      {/* ── BOTTOM CTA ── */}
      <div style={{background:"#1a2e1a",margin:"0 48px 80px",borderRadius:"24px",padding:"64px 80px",maxWidth:1004,marginLeft:"auto",marginRight:"auto",display:"grid",gridTemplateColumns:"1fr auto",gap:"40px",alignItems:"center"}}>
        <div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:"32px",color:"white",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"12px",lineHeight:1.15}}>
            Built for the relationship.<br/><span style={{color:"#6fa67d"}}>Not the record.</span>
          </div>
          <p style={{fontSize:"15px",color:"rgba(255,255,255,0.5)",margin:0,lineHeight:1.6,maxWidth:400}}>
            Upgrade only when your practice grows.
          </p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"10px",flexShrink:0}}>
          <button onClick={()=>onFlow("onboarding")} style={{
            padding:"15px 32px",borderRadius:"12px",border:"none",
            background:"white",color:"#1a2e1a",fontWeight:700,
            cursor:"pointer",fontSize:"14px",whiteSpace:"nowrap",letterSpacing:"-0.1px",
            fontFamily:"'DM Sans',sans-serif"
          }}>Start Free in Under 3 Minutes →</button>
          <button onClick={()=>onFlow("provider")} style={{
            padding:"13px 32px",borderRadius:"12px",
            border:"1px solid rgba(255,255,255,0.15)",
            background:"transparent",color:"rgba(255,255,255,0.6)",
            fontWeight:500,cursor:"pointer",fontSize:"14px",whiteSpace:"nowrap",
            fontFamily:"'DM Sans',sans-serif"
          }}>See a live demo first</button>
        </div>
      </div>

    </div>
  );
}

// ─── PRICING PAGE ─────────────────────────────────────────────────────────────
function PricingPage({ onFlow }) {
  const [hovered, setHovered] = useState(null);
  const tiers = [
    {
      name:"Free", price:"$0", sub:"forever · up to 10 patients",
      dark:false, popular:false,
      cta:"Start free →", ctaAction:()=>onFlow("onboarding"),
      features:["Patients book themselves","Doxy or Zoom link in every reminder","Daily check-ins & session prep","PHQ-9 & GAD-7 auto-scored","Standard intake forms · digitally signed","In-app patient payments","Basic superbills","Deterioration alerts — on every plan","Session brief before every session","AI session focus suggestions","HIPAA compliant · BAA included","Email support"]
    },
    {
      name:"Growth", price:"$49", sub:"/month · cancel anytime",
      dark:true, popular:true,
      cta:"Start Free in Under 3 Minutes →", ctaAction:()=>onFlow("onboarding"),
      features:["Everything in Free","Up to 25 patients","Invoice sends itself after every session","AI session note drafted automatically","AI dropout risk alerts","Custom reminder sequences","Two-way SMS rescheduling","Late cancellation fee enforced automatically","Basic waitlist management","Custom intake forms","25 validated clinical measures","Set measure frequency per patient","Custom exercises — upload PDF, audio, or video","Exportable outcome reports PDF/CSV","AI progress summaries for patients","$149/form custom measure builds","Priority email + chat support"]
    },
    {
      name:"Teams", price:"$149", sub:"/seat/month · min 3 seats",
      dark:false, popular:false,
      cta:"Contact us →", ctaAction:()=>onFlow("onboarding"),
      features:["Everything in Growth","Unlimited patients","Dedicated onboarding with account manager","EHR integration — one-way & bidirectional available","Additional integration costs apply","25 custom forms built by Clearway ($149 after)","Compliance downloads + full audit trail","AI data scientist — what's driving revenue & retention","AI-powered smart waitlist","Cross-provider alerts — whole practice in one view","Practice-level outcome dashboard","Supervision exports","Shared patient roster across providers","Patient transfer between providers","One booking page for whole practice","Office manager login","ROI guarantee","Dedicated account manager + email + chat"]
    }
  ];

  const faqs = [
    {q:"What counts as a patient?", a:"Any patient you've invited to Clearway and who has an active profile. You can archive patients at any time — archived patients don't count toward your limit."},
    {q:"Can I keep my Doxy or Zoom room?", a:"Yes. Clearway doesn't replace your video tool — it sends your existing Doxy or Zoom link automatically in every reminder. You keep what you have."},
    {q:"Is Clearway HIPAA compliant?", a:"Yes, on every plan. A Business Associate Agreement (BAA) is included at no extra cost. You don't need a paid plan to get HIPAA compliance."},
    {q:"What is a custom form?", a:"A clinical measure, intake form, or exercise protocol you've created that isn't in our standard library. Send it to us and we'll build it into your Clearway account — scored, administered, and tracked automatically. $149 per form, on any plan. Teams customers get 25 included."},
    {q:"What does EHR integration mean?", a:"Clearway can connect to your existing EHR — SimplePractice, TherapyNotes, Jane App, and others. One-way sync exports outcome data and session records into your EHR. Bidirectional sync keeps both systems in sync automatically. Both are available on Teams. Additional integration costs apply depending on your EHR."},
    {q:"What is the ROI guarantee?", a:"Available on Teams plans. If Clearway doesn't demonstrably improve your practice metrics within 90 days, we'll work with you until it does or refund your first month. Contact us for details."},
    {q:"Can I cancel anytime?", a:"Yes. No annual contracts, no cancellation fees on monthly plans. Your data is yours — export it anytime."},
    {q:"What happens when I hit my patient limit?", a:"Clearway will let you know when you're approaching your limit. You can upgrade at any time, or archive inactive patients to stay on your current plan."},
  ];

  return (
    <div style={{minHeight:"100vh",background:"#f7f9f7",fontFamily:"'DM Sans',sans-serif"}}>

      {/* Nav */}
      <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 48px",height:64,background:"rgba(247,249,247,0.92)",backdropFilter:"blur(16px)",borderBottom:"1px solid rgba(26,46,26,0.07)",position:"sticky",top:0,zIndex:50}}>
        <div style={{display:"flex",alignItems:"center",gap:"9px",cursor:"pointer"}} onClick={()=>onFlow("landing")}>
          <div style={{width:30,height:30,borderRadius:"9px",background:"#1a2e1a",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#a5d6a7",fontSize:"13px",fontWeight:700}}>C</span>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:"17px",fontWeight:700,color:"#1a2e1a",letterSpacing:"-0.3px"}}>Clearway</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
          <button onClick={()=>onFlow("landing")} style={{padding:"8px 16px",borderRadius:"8px",border:"none",background:"transparent",color:"#4a6741",fontWeight:500,cursor:"pointer",fontSize:"14px"}}>← Back</button>
          <button onClick={()=>onFlow("onboarding")} style={{padding:"9px 20px",borderRadius:"9px",border:"none",background:"#1a2e1a",color:"white",fontWeight:600,cursor:"pointer",fontSize:"14px"}}>Start free →</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{textAlign:"center",padding:"72px 48px 56px"}}>
        <h1 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(36px,4vw,52px)",color:"#1a2e1a",fontWeight:700,letterSpacing:"-1.5px",margin:"0 0 16px"}}>
          Start free. Grow when you're ready.
        </h1>
        <p style={{fontSize:"17px",color:"#6a8a6a",maxWidth:440,margin:"0 auto",lineHeight:1.65}}>
          No credit card. No sales call. No onboarding fee. HIPAA compliant on every plan.
        </p>
      </div>

      {/* Three cards */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 48px 80px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px",alignItems:"start"}}>
        {tiers.map((t,i)=>(
          <div key={i} style={{
            background:t.dark?"#1a2e1a":"white",
            borderRadius:"24px",padding:"36px",
            border:t.popular?"2px solid #4a7c59":"1px solid #e8f0e8",
            position:"relative",overflow:"hidden"
          }}>
            {t.popular && (
              <div style={{position:"absolute",top:20,right:20,background:"#6fa67d",borderRadius:"20px",padding:"3px 10px"}}>
                <span style={{fontSize:"10px",color:"#1a2e1a",fontWeight:700}}>Most popular</span>
              </div>
            )}
            <div style={{fontSize:"11px",color:t.dark?"#6fa67d":"#8aa88a",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"12px"}}>{t.name}</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:"44px",color:t.dark?"white":"#1a2e1a",fontWeight:700,lineHeight:1,marginBottom:"4px"}}>{t.price}</div>
            <div style={{fontSize:"13px",color:t.dark?"rgba(255,255,255,0.4)":"#8aa88a",marginBottom:"28px"}}>{t.sub}</div>
            <div style={{display:"flex",flexDirection:"column",gap:"9px",marginBottom:"32px"}}>
              {t.features.map((f,j)=>(
                <div key={j} style={{display:"flex",gap:"9px",alignItems:"flex-start"}}>
                  <span style={{color:t.dark?"#6fa67d":"#4a7c59",fontSize:"12px",flexShrink:0,marginTop:"2px"}}>✓</span>
                  <span style={{fontSize:"13px",color:t.dark?"rgba(255,255,255,0.72)":"#4a6741",lineHeight:1.45}}>{f}</span>
                </div>
              ))}
            </div>
            <button
              onMouseEnter={()=>setHovered(i)}
              onMouseLeave={()=>setHovered(null)}
              onClick={t.ctaAction}
              style={{
                width:"100%",padding:"14px",borderRadius:"12px",
                border:t.dark?"none":"1.5px solid #1a2e1a",
                background:t.dark?"white":hovered===i?"#1a2e1a":"white",
                color:t.dark?"#1a2e1a":hovered===i?"white":"#1a2e1a",
                fontWeight:700,cursor:"pointer",fontSize:"14px",
                fontFamily:"'DM Sans',sans-serif",transition:"all 0.15s"
              }}
            >{t.cta}</button>
          </div>
        ))}
      </div>

      {/* Competitor callout */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 48px 80px"}}>
        <div style={{background:"white",borderRadius:"20px",padding:"28px 32px",border:"1px solid #e8f0e8"}}>
          <div style={{fontSize:"12px",color:"#8aa88a",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:"6px"}}>How we compare</div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:"18px",color:"#1a2e1a",fontWeight:700,lineHeight:1.2,marginBottom:"20px"}}>A fraction of the cost. Features they don't have.</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px"}}>
            {[
              {name:"SimplePractice",price:"$74+/mo",note:"No patient app · No AI · No between-session layer"},
              {name:"Luma / Phreesia",price:"$250–800+/mo",note:"Enterprise only · Weeks of setup · No companion app"},
              {name:"Clearway Growth",price:"$49/mo",note:"Patient companion app · AI alerts · Set up in 3 minutes",highlight:true},
            ].map((c,i)=>(
              <div key={i} style={{
                padding:"16px 20px",borderRadius:"14px",
                background:c.highlight?"#1a2e1a":"#f7f9f7",
                border:c.highlight?"1px solid #1a2e1a":"1px solid #e8f0e8"
              }}>
                <div style={{fontSize:"12px",fontWeight:700,color:c.highlight?"#6fa67d":"#8aa88a",marginBottom:"4px"}}>{c.name}</div>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:"22px",color:c.highlight?"white":"#1a2e1a",fontWeight:700,marginBottom:"4px"}}>{c.price}</div>
                <div style={{fontSize:"11px",color:c.highlight?"rgba(255,255,255,0.55)":"#9ab09a",lineHeight:1.4}}>{c.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full comparison table */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 48px 80px"}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"32px",textAlign:"center"}}>Full feature comparison</h2>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:"13px",tableLayout:"fixed"}}>
            <colgroup>
              <col style={{width:"34%"}}/>
              <col style={{width:"22%"}}/>
              <col style={{width:"22%"}}/>
              <col style={{width:"22%"}}/>
            </colgroup>
            <thead>
              <tr>
                <th style={{padding:"12px 16px",textAlign:"left",border:"0.5px solid #e8f0e8",background:"#f7f9f7",fontWeight:500,color:"#8aa88a",fontSize:"12px"}}></th>
                {["Free","Growth","Teams"].map((t,i)=>(
                  <th key={i} style={{padding:"12px 16px",textAlign:"center",border:"0.5px solid #e8f0e8",background:t==="Growth"?"rgba(74,124,89,0.06)":"#f7f9f7",fontWeight:700,color:"#1a2e1a",fontSize:"13px"}}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {section:"Scale"},
                {label:"Active patients","free":"10","growth":"25","teams":"Unlimited"},
                {label:"Providers","free":"1","growth":"1","teams":"3–15+"},
                {section:"Getting started"},
                {label:"Up and running","free":"Under 3 minutes","growth":"Under 3 minutes","teams":"Dedicated onboarding"},
                {label:"CSV patient import","free":"✓","growth":"✓","teams":"✓ + bulk fields"},
                {label:"Doxy / Zoom link in reminders","free":"✓","growth":"✓","teams":"✓"},
                {section:"Scheduling"},
                {label:"Patients book themselves","free":"✓","growth":"✓","teams":"✓"},
                {label:"ICS feed — shows in any calendar app","free":"✓","growth":"✓","teams":"✓"},
                {label:"Email + SMS reminders","free":"Standard timing","growth":"Custom sequences","teams":"Practice-wide templates"},
                {label:"Two-way SMS rescheduling","free":"—","growth":"✓","teams":"✓"},
                {label:"Late cancellation fee enforced","free":"—","growth":"✓","teams":"✓"},
                {label:"Waitlist","free":"—","growth":"Basic","teams":"AI-powered"},
                {label:"Group practice booking page","free":"—","growth":"—","teams":"✓"},
                {section:"Patient intake"},
                {label:"Standard forms — consent, HIPAA, demographics","free":"✓","growth":"✓","teams":"✓"},
                {label:"Custom intake forms","free":"—","growth":"✓","teams":"✓"},
                {label:"Shared intake templates across practice","free":"—","growth":"—","teams":"✓"},
                {label:"Compliance downloads + audit trail","free":"—","growth":"—","teams":"✓"},
                {section:"Clinical measures"},
                {label:"PHQ-9 and GAD-7 auto-scored","free":"✓","growth":"✓","teams":"✓"},
                {label:"25 validated measures (depression, anxiety, trauma, OCD, ADHD…)","free":"—","growth":"✓","teams":"✓"},
                {label:"Configurable measure frequency","free":"—","growth":"✓","teams":"✓ per presenting problem"},
                {label:"Custom measure — built by Clearway","free":"$149/form","growth":"$149/form","teams":"25 included · $149 after"},
                {section:"Patient experience"},
                {label:"Daily mood check-in — 30 seconds","free":"✓","growth":"✓","teams":"✓"},
                {label:"Session prep questions — 3 before every appointment","free":"✓","growth":"✓","teams":"✓"},
                {label:"Exercises assigned through app","free":"Standard library","growth":"Upload your own","teams":"Shared practice library"},
                {label:"Patient progress — PHQ-9 trend, mood chart, streak","free":"✓","growth":"✓","teams":"✓"},
                {label:"Streaks and milestone celebrations","free":"✓","growth":"✓","teams":"✓"},
                {label:"Automatic engagement nudges","free":"—","growth":"✓","teams":"✓"},
                {label:"AI progress summary for patients","free":"—","growth":"✓","teams":"✓"},
                {section:"Before every session"},
                {label:"Session brief — whole week at a glance","free":"✓","growth":"✓","teams":"✓"},
                {label:"AI suggested focus areas","free":"✓","growth":"✓","teams":"✓"},
                {label:"AI session note drafted after session","free":"—","growth":"✓","teams":"✓"},
                {section:"AI alerts"},
                {label:"Deterioration alert — score spikes","free":"✓","growth":"✓","teams":"✓"},
                {label:"Dropout risk alert","free":"—","growth":"✓","teams":"✓"},
                {label:"Cross-provider alerts","free":"—","growth":"—","teams":"✓"},
                {section:"Billing & payments"},
                {label:"In-app patient payments — card on file","free":"✓","growth":"✓","teams":"✓"},
                {label:"Invoice sends itself after session ends","free":"—","growth":"✓","teams":"✓"},
                {label:"Superbills","free":"Basic","growth":"CPT + diagnosis auto-filled","teams":"CPT + diagnosis auto-filled"},
                {label:"Revenue dashboard","free":"—","growth":"✓","teams":"Whole practice view"},
                {section:"Outcomes & records"},
                {label:"Exportable outcome reports","free":"—","growth":"PDF / CSV","teams":"PDF / CSV"},
                {label:"Supervision exports","free":"—","growth":"—","teams":"✓"},
                {label:"Practice-level outcomes dashboard","free":"—","growth":"—","teams":"✓"},
                {section:"Teams only"},
                {label:"EHR integration — one-way and bidirectional available","free":"—","growth":"—","teams":"✓ Additional costs apply"},
                {label:"Shared patient roster + patient transfer","free":"—","growth":"—","teams":"✓"},
                {label:"Office manager login","free":"—","growth":"—","teams":"✓"},
                {label:"AI data scientist","free":"—","growth":"—","teams":"✓"},
                {label:"ROI guarantee","free":"—","growth":"—","teams":"✓"},
                {section:"Security & support"},
                {label:"HIPAA compliant","free":"✓","growth":"✓","teams":"✓"},
                {label:"BAA included","free":"✓","growth":"✓","teams":"✓"},
                {label:"Support","free":"Email","growth":"Priority email + chat","teams":"Dedicated account manager + email + chat"},
              ].map((row,i)=>{
                if(row.section) return (
                  <tr key={i}>
                    <td colSpan="4" style={{padding:"8px 16px",background:"#f0f4f0",border:"0.5px solid #e8f0e8",fontSize:"11px",fontWeight:700,color:"#6a8a6a",textTransform:"uppercase",letterSpacing:"0.5px"}}>{row.section}</td>
                  </tr>
                );
                const val = (v) => v === "✓" ? <span style={{color:"#4a7c59",fontSize:"15px"}}>✓</span> : v === "—" ? <span style={{color:"#ccc"}}>—</span> : <span style={{color:"#4a6741"}}>{v}</span>;
                return (
                  <tr key={i} style={{background:i%2===0?"white":"#fafcfa"}}>
                    <td style={{padding:"10px 16px",border:"0.5px solid #e8f0e8",color:"#1a2e1a",lineHeight:1.4}}>{row.label}</td>
                    <td style={{padding:"10px 16px",border:"0.5px solid #e8f0e8",textAlign:"center"}}>{val(row.free)}</td>
                    <td style={{padding:"10px 16px",border:"0.5px solid #e8f0e8",textAlign:"center",background:"rgba(74,124,89,0.04)"}}>{val(row.growth)}</td>
                    <td style={{padding:"10px 16px",border:"0.5px solid #e8f0e8",textAlign:"center"}}>{val(row.teams)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQs */}
      <div style={{maxWidth:720,margin:"0 auto",padding:"0 48px 80px"}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"#1a2e1a",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"32px",textAlign:"center"}}>Common questions</h2>
        <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
          {faqs.map((faq,i)=>(
            <div key={i} style={{background:"white",borderRadius:"14px",padding:"20px 24px",border:"1px solid #e8f0e8",marginBottom:"8px"}}>
              <div style={{fontSize:"15px",fontWeight:700,color:"#1a2e1a",marginBottom:"8px"}}>{faq.q}</div>
              <div style={{fontSize:"14px",color:"#6a8a6a",lineHeight:1.65}}>{faq.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{background:"#1a2e1a",margin:"0 48px 80px",borderRadius:"24px",padding:"56px 72px",maxWidth:1004,marginLeft:"auto",marginRight:"auto",display:"grid",gridTemplateColumns:"1fr auto",gap:"40px",alignItems:"center"}}>
        <div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:"28px",color:"white",fontWeight:700,letterSpacing:"-0.8px",marginBottom:"10px",lineHeight:1.15}}>
            Built for the relationship.<br/><span style={{color:"#6fa67d"}}>Not the record.</span>
          </div>
          <p style={{fontSize:"14px",color:"rgba(255,255,255,0.5)",margin:0,lineHeight:1.6}}>Upgrade only when your practice grows.</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"10px",flexShrink:0}}>
          <button onClick={()=>onFlow("onboarding")} style={{padding:"14px 28px",borderRadius:"12px",border:"none",background:"white",color:"#1a2e1a",fontWeight:700,cursor:"pointer",fontSize:"14px",whiteSpace:"nowrap",fontFamily:"'DM Sans',sans-serif"}}>Start Free in Under 3 Minutes →</button>
          <button onClick={()=>onFlow("provider")} style={{padding:"12px 28px",borderRadius:"12px",border:"1px solid rgba(255,255,255,0.15)",background:"transparent",color:"rgba(255,255,255,0.6)",fontWeight:500,cursor:"pointer",fontSize:"14px",whiteSpace:"nowrap",fontFamily:"'DM Sans',sans-serif"}}>See a live demo first</button>
        </div>
      </div>

    </div>
  );
}


export default function App() {
  const [flow, setFlow] = useState("landing");
  const views = { landing:<Landing onFlow={setFlow}/>, home:<PatientHome onFlow={setFlow}/>, checkin:<DailyCheckin onFlow={setFlow}/>, session:<SessionPrep onFlow={setFlow}/>, exercise:<Exercises onFlow={setFlow}/>, progress:<Progress onFlow={setFlow}/>, provider:<ProviderDash onFlow={setFlow}/>, onboarding:<Onboarding onFlow={setFlow}/>, pricing:<PricingPage onFlow={setFlow}/> };
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=DM+Sans:wght@400;500;600;700&display=swap');*{box-sizing:border-box;}body{margin:0;}button,input,textarea{font-family:'DM Sans',sans-serif;}`}</style>
      {views[flow]}
      <FlowSwitcher current={flow} onChange={setFlow}/>
    </>
  );
}
