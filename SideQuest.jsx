import { useState, useEffect, useRef } from "react";

// ─── THEME DEFINITIONS ───────────────────────────────────────────────────────
const THEMES = {
  fantasy:  { name:"Fantasy RPG",     bg:"linear-gradient(135deg,#0d0a1e 0%,#1a1035 50%,#0d1a2e 100%)", card:"rgba(255,255,255,0.06)", cardBorder:"rgba(138,107,255,0.25)", accent:"#a78bfa", accentGlow:"rgba(167,139,250,0.4)", secondary:"#60a5fa", text:"#e2d9ff", textMuted:"#9d8ec4", navBg:"rgba(13,10,30,0.97)",  headerBg:"rgba(13,10,30,0.92)",  font:"'Cinzel', serif" },
  cyberpunk:{ name:"Cyberpunk",        bg:"linear-gradient(135deg,#0a0a0f 0%,#0f0a1a 50%,#0a1a0f 100%)", card:"rgba(255,255,255,0.05)", cardBorder:"rgba(0,255,170,0.2)",   accent:"#00ffaa", accentGlow:"rgba(0,255,170,0.4)",   secondary:"#ff006e", text:"#d4ffe8", textMuted:"#6b9e80", navBg:"rgba(10,10,15,0.97)",  headerBg:"rgba(10,10,15,0.92)",  font:"'Orbitron', monospace" },
  pirate:   { name:"Pirate Adventure", bg:"linear-gradient(135deg,#0a1628 0%,#1a2a1a 50%,#2a1a0a 100%)", card:"rgba(255,255,255,0.06)", cardBorder:"rgba(255,185,0,0.25)",  accent:"#f5a623", accentGlow:"rgba(245,166,35,0.4)",  secondary:"#e84545", text:"#fff5d6", textMuted:"#9e8a5a", navBg:"rgba(10,22,40,0.97)",  headerBg:"rgba(10,22,40,0.92)",  font:"'Cinzel', serif" },
  space:    { name:"Space Explorer",   bg:"linear-gradient(135deg,#020616 0%,#0a0a2e 50%,#020616 100%)",  card:"rgba(255,255,255,0.05)", cardBorder:"rgba(100,200,255,0.2)", accent:"#64c8ff", accentGlow:"rgba(100,200,255,0.35)",secondary:"#b455ff", text:"#d0f0ff", textMuted:"#5a8ea0", navBg:"rgba(2,6,22,0.97)",    headerBg:"rgba(2,6,22,0.92)",    font:"'Orbitron', monospace" },
  minimal:  { name:"Minimal Modern",   bg:"linear-gradient(135deg,#111118 0%,#18181f 100%)",              card:"rgba(255,255,255,0.06)", cardBorder:"rgba(255,255,255,0.1)", accent:"#ffffff", accentGlow:"rgba(255,255,255,0.2)",secondary:"#a0a0b0", text:"#f0f0f5", textMuted:"#666678", navBg:"rgba(17,17,24,0.97)", headerBg:"rgba(17,17,24,0.92)", font:"'Inter', sans-serif" },
};

// ─── TIER CONFIG ─────────────────────────────────────────────────────────────
const TIERS = {
  Common:    { color:"#6ee7b7", glow:"rgba(110,231,183,0.4)", xp:10,  gradient:"linear-gradient(135deg,#064e3b,#065f46)" },
  Rare:      { color:"#60a5fa", glow:"rgba(96,165,250,0.4)",  xp:25,  gradient:"linear-gradient(135deg,#1e3a8a,#1d4ed8)" },
  Epic:      { color:"#c084fc", glow:"rgba(192,132,252,0.5)", xp:50,  gradient:"linear-gradient(135deg,#4a1d96,#6d28d9)" },
  Legendary: { color:"#fb923c", glow:"rgba(251,146,60,0.5)",  xp:100, gradient:"linear-gradient(135deg,#92400e,#d97706)" },
  Mythic:    { color:"#f87171", glow:"rgba(248,113,113,0.6)", xp:250, gradient:"linear-gradient(135deg,#7f1d1d,#dc2626)" },
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id:1, name:"Alex",   level:12, xp:1840, xpNext:2000, color:"#a78bfa", title:"Quest Seeker",  streak:7,  completed:34, rank:1 },
  { id:2, name:"Sam",    level:9,  xp:1200, xpNext:1500, color:"#60a5fa", title:"Shadow Walker", streak:3,  completed:21, rank:2 },
  { id:3, name:"Jordan", level:7,  xp:850,  xpNext:1000, color:"#6ee7b7", title:"Iron Blade",    streak:5,  completed:15, rank:3 },
  { id:4, name:"Casey",  level:5,  xp:420,  xpNext:600,  color:"#fb923c", title:"Brave Squire",  streak:1,  completed:9,  rank:4 },
  { id:5, name:"Riley",  level:3,  xp:180,  xpNext:300,  color:"#f87171", title:"Novice",        streak:0,  completed:4,  rank:5 },
];
const ME = MOCK_USERS[0];

const MOCK_QUESTS = [
  { id:1, title:"Touch Grass",         tier:"Rare",      difficulty:"Easy",   xp:25,  creator:"Sam",   desc:"Go outside and touch actual grass. Photo proof required.",    daysLeft:3   },
  { id:2, title:"Stranger Compliment", tier:"Common",    difficulty:"Easy",   xp:10,  creator:"Alex",  desc:"Give a genuine compliment to a total stranger.",               daysLeft:7   },
  { id:3, title:"Summit Seeker",       tier:"Epic",      difficulty:"Hard",   xp:50,  creator:"Jordan",desc:"Hike to the top of any hill and capture the view.",             daysLeft:14  },
  { id:4, title:"Midnight Snack Run",  tier:"Legendary", difficulty:"Medium", xp:100, creator:"Casey", desc:"Get food from somewhere new after midnight.",                  daysLeft:5   },
  { id:5, title:"The Silent Hour",     tier:"Mythic",    difficulty:"Extreme",xp:250, creator:"Riley", desc:"One full hour — no phone, no screen, no noise. Prove it.",     daysLeft:30  },
  { id:6, title:"New Coffee Shop",     tier:"Common",    difficulty:"Easy",   xp:10,  creator:"Sam",   desc:"Try a coffee shop you've never been to before.",               daysLeft:null},
  { id:7, title:"Random Act of Art",   tier:"Rare",      difficulty:"Medium", xp:25,  creator:"Alex",  desc:"Create something artistic and share it with the crew.",        daysLeft:10  },
  { id:8, title:"Cold Shower Week",    tier:"Epic",      difficulty:"Hard",   xp:50,  creator:"Jordan",desc:"Cold shower every morning for 7 days straight.",               daysLeft:7   },
];

const COMPLETED_QUESTS = [
  { id:1, title:"Touch Grass",         tier:"Rare",      xp:25,  completedAt:"2 days ago",  note:"Found actual grass in a parking lot gap." },
  { id:2, title:"New Coffee Shop",     tier:"Common",    xp:10,  completedAt:"4 days ago",  note:"Tried a tiny place downtown, great oat latte." },
  { id:3, title:"Stranger Compliment", tier:"Common",    xp:10,  completedAt:"1 week ago",  note:"Told someone their jacket was fire." },
  { id:4, title:"Random Act of Art",   tier:"Rare",      xp:25,  completedAt:"2 weeks ago", note:"Drew a portrait on a napkin at lunch." },
  { id:5, title:"Summit Seeker",       tier:"Epic",      xp:50,  completedAt:"3 weeks ago", note:"Took the long route up, worth it." },
];

const MOCK_FEED = [
  { id:1, user:MOCK_USERS[1], quest:"Touch Grass",         tier:"Rare",   xp:25, time:"2h ago",  likes:7,  comments:[{user:MOCK_USERS[0],text:"LMAO actually did it",time:"1h ago"},{user:MOCK_USERS[2],text:"legend",time:"45m ago"}] },
  { id:2, user:MOCK_USERS[2], quest:"Summit Seeker",       tier:"Epic",   xp:50, time:"5h ago",  likes:14, comments:[{user:MOCK_USERS[0],text:"Incredible view!!",time:"4h ago"}] },
  { id:3, user:MOCK_USERS[3], quest:"New Coffee Shop",     tier:"Common", xp:10, time:"1d ago",  likes:4,  comments:[] },
  { id:4, user:MOCK_USERS[4], quest:"Stranger Compliment", tier:"Common", xp:10, time:"1d ago",  likes:9,  comments:[{user:MOCK_USERS[1],text:"this is so wholesome",time:"20h ago"}] },
  { id:5, user:MOCK_USERS[1], quest:"Cold Shower Week",    tier:"Epic",   xp:50, time:"2d ago",  likes:21, comments:[{user:MOCK_USERS[0],text:"W behaviour",time:"2d ago"},{user:MOCK_USERS[2],text:"insane",time:"1d ago"},{user:MOCK_USERS[3],text:"respect",time:"1d ago"}] },
];

const ACHIEVEMENTS = [
  { id:1, color:"#f5a623", name:"First Quest",      desc:"Complete your first quest",    unlocked:true  },
  { id:2, color:"#60a5fa", name:"Explorer",         desc:"Complete 10 quests",           unlocked:true  },
  { id:3, color:"#6ee7b7", name:"Adventurer",       desc:"Complete 25 quests",           unlocked:true  },
  { id:4, color:"#fb923c", name:"On Fire",          desc:"5-day streak",                 unlocked:true  },
  { id:5, color:"#c084fc", name:"Epic Hunter",      desc:"Complete 5 Epic quests",       unlocked:false },
  { id:6, color:"#fb923c", name:"Legendary Hunter", desc:"Complete a Legendary quest",   unlocked:false },
  { id:7, color:"#f87171", name:"Mythic Hunter",    desc:"Complete a Mythic quest",      unlocked:false },
  { id:8, color:"#fbbf24", name:"Quest Master",     desc:"Complete 50 quests",           unlocked:false },
];

const NOTIFICATIONS = [
  { id:1, type:"success", text:"Your quest 'Random Act of Art' was approved!", time:"10m ago", read:false },
  { id:2, type:"comment", text:"Sam commented on your completion",             time:"1h ago",  read:false },
  { id:3, type:"like",    text:"Jordan liked your post",                       time:"2h ago",  read:true  },
  { id:4, type:"level",   text:"You leveled up to Level 12!",                  time:"1d ago",  read:true  },
  { id:5, type:"achieve", text:"Achievement unlocked: Adventurer",             time:"2d ago",  read:true  },
];

// ─── FONTS ───────────────────────────────────────────────────────────────────
const injectFonts = () => {
  if (document.getElementById("sq-fonts")) return;
  const l = document.createElement("link");
  l.id = "sq-fonts"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Orbitron:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap";
  document.head.appendChild(l);
};

// ─── SVG ICONS ───────────────────────────────────────────────────────────────
const Icon = {
  home:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  feed:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  ranks:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 20 18 10"/><polyline points="12 20 12 4"/><polyline points="6 20 6 14"/></svg>,
  profile: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  settings:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  bell:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  check:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  heart:   (filled, color) => <svg width="16" height="16" viewBox="0 0 24 24" fill={filled?color:"none"} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  chat:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  camera:  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  imgPlaceholder: (color) => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{opacity:0.5}}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  star:    (filled, color) => <svg width="18" height="18" viewBox="0 0 24 24" fill={filled?color:"none"} stroke={color} strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  bolt:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  trophy:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2"/><rect x="6" y="18" width="12" height="4" rx="1"/></svg>,
  up:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>,
  medal:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
};

// ─── HELPER COMPONENTS ────────────────────────────────────────────────────────
const TierDot = ({ tier, size=8 }) => {
  const color = TIERS[tier]?.color || "#fff";
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" style={{flexShrink:0,display:"inline-block"}}>
      <circle cx="5" cy="5" r="3.5" fill="none" stroke={color} strokeWidth="1.8"/>
      <circle cx="5" cy="5" r="1.5" fill={color}/>
    </svg>
  );
};

const TierBadge = ({ tier, small }) => {
  const t = TIERS[tier];
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:small?"2px 8px":"4px 10px",borderRadius:20,background:t.gradient,color:t.color,fontSize:small?10:11,fontWeight:700,letterSpacing:1,boxShadow:`0 0 8px ${t.glow}`,textTransform:"uppercase",whiteSpace:"nowrap"}}>
      <TierDot tier={tier} size={small?7:8}/> {tier}
    </span>
  );
};

// Animated XP bar — animates from 0 on mount
const XPBar = ({ current, max, accent }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(Math.min((current/max)*100, 100)), 120);
    return () => clearTimeout(t);
  }, [current, max]);
  return (
    <div style={{position:"relative",height:6,borderRadius:10,background:"rgba(255,255,255,0.1)",overflow:"hidden"}}>
      <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${width}%`,background:`linear-gradient(90deg,${accent},${accent}dd)`,borderRadius:10,boxShadow:`0 0 10px ${accent}80`,transition:"width 1.1s cubic-bezier(0.22,1,0.36,1)"}}/>
    </div>
  );
};

const Avatar = ({ user, size=36 }) => (
  <div style={{width:size,height:size,borderRadius:"50%",background:`${user.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.34,flexShrink:0,border:`2px solid ${user.color}55`,color:user.color,fontWeight:700}}>
    {user.name.slice(0,2).toUpperCase()}
  </div>
);

const GlassCard = ({ children, style={}, onClick, theme, glow }) => (
  <div onClick={onClick} style={{background:theme.card,border:`1px solid ${glow?theme.accentGlow:theme.cardBorder}`,borderRadius:16,backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",boxShadow:glow?`0 0 20px ${theme.accentGlow},0 4px 24px rgba(0,0,0,0.3)`:"0 4px 24px rgba(0,0,0,0.3)",cursor:onClick?"pointer":"default",transition:"transform 0.15s,box-shadow 0.15s",...style}}>
    {children}
  </div>
);

const SectionLabel = ({ children, theme }) => (
  <div style={{fontSize:11,color:theme.textMuted,letterSpacing:2,textTransform:"uppercase",fontWeight:600,padding:"0 16px",marginBottom:10}}>
    {children}
  </div>
);

// ─── HOME ─────────────────────────────────────────────────────────────────────
const HomeScreen = ({ theme, onQuestOpen, onCreateQuest }) => {
  const [search, setSearch] = useState("");
  const filtered = MOCK_QUESTS.filter(q => q.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{padding:"0 0 90px"}}>
      {/* User XP header */}
      <div style={{padding:"16px 16px 14px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
          <div>
            <div style={{fontSize:12,color:theme.textMuted,fontWeight:500,marginBottom:2}}>Welcome back</div>
            <div style={{fontSize:21,fontWeight:700,color:theme.text,fontFamily:theme.font,lineHeight:1}}>{ME.name}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:11,color:theme.textMuted}}>Level {ME.level}</div>
            <div style={{fontSize:13,color:theme.accent,fontWeight:700}}>{ME.xp} / {ME.xpNext} XP</div>
          </div>
        </div>
        <XPBar current={ME.xp} max={ME.xpNext} accent={theme.accent}/>
      </div>

      {/* Create quest button */}
      <div style={{padding:"0 16px",marginBottom:14}}>
        <button onClick={onCreateQuest} style={{width:"100%",padding:"12px",borderRadius:14,border:`1px dashed ${theme.cardBorder}`,background:"rgba(255,255,255,0.03)",color:theme.textMuted,fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create a new quest
        </button>
      </div>

      {/* Search */}
      <div style={{padding:"0 16px",marginBottom:12}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search quests…" style={{width:"100%",padding:"10px 14px",borderRadius:12,background:"rgba(255,255,255,0.07)",border:`1px solid ${theme.cardBorder}`,color:theme.text,fontSize:14,outline:"none",boxSizing:"border-box"}}/>
      </div>

      <SectionLabel theme={theme}>Quest Board — {filtered.length} available</SectionLabel>

      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:12}}>
        {filtered.map(q => {
          const t = TIERS[q.tier];
          return (
            <GlassCard key={q.id} theme={theme} onClick={()=>onQuestOpen(q)} style={{padding:16,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,right:0,width:80,height:80,background:`radial-gradient(circle,${t.glow} 0%,transparent 70%)`,pointerEvents:"none"}}/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <TierBadge tier={q.tier}/>
                <div style={{fontSize:12,color:theme.textMuted}}>by {q.creator}</div>
              </div>
              <div style={{fontSize:17,fontWeight:700,color:theme.text,marginBottom:4,fontFamily:theme.font}}>{q.title}</div>
              <div style={{fontSize:13,color:theme.textMuted,marginBottom:12,lineHeight:1.5}}>{q.desc}</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",gap:12}}>
                  <span style={{fontSize:12,color:t.color,fontWeight:700}}>+{q.xp} XP</span>
                  <span style={{fontSize:12,color:theme.textMuted}}>{q.difficulty}</span>
                  {q.daysLeft && <span style={{fontSize:12,color:theme.textMuted}}>{q.daysLeft}d left</span>}
                </div>
                <button style={{padding:"6px 16px",borderRadius:20,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${theme.accent},${theme.secondary})`,color:"#000",fontSize:12,fontWeight:700,boxShadow:`0 0 12px ${theme.accentGlow}`}}>
                  Accept
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

// ─── CREATE QUEST MODAL ───────────────────────────────────────────────────────
const CreateQuestModal = ({ theme, onClose }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tier, setTier] = useState("Common");
  const [difficulty, setDifficulty] = useState("Easy");
  const [proof, setProof] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef();

  const canSubmit = title.trim().length > 0 && desc.trim().length > 0 && proof;

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) setProof({ name: f.name, type: f.type, url: URL.createObjectURL(f) });
  };

  if (submitted) return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:900,padding:24}}>
      <GlassCard theme={theme} glow style={{padding:32,textAlign:"center",maxWidth:320,width:"100%"}}>
        <div style={{width:64,height:64,borderRadius:"50%",background:"rgba(110,231,183,0.15)",border:"2px solid #6ee7b7",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          {Icon.check}
        </div>
        <div style={{fontSize:20,fontWeight:700,color:theme.text,marginBottom:8,fontFamily:theme.font}}>Quest Submitted</div>
        <div style={{fontSize:13,color:theme.textMuted,marginBottom:20,lineHeight:1.6}}>Your quest is pending admin review. You'll be notified when it's approved and posted to the board.</div>
        <button onClick={onClose} style={{width:"100%",padding:"14px",borderRadius:14,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${theme.accent},${theme.secondary})`,color:"#000",fontWeight:700,fontSize:14}}>
          Back to Quests
        </button>
      </GlassCard>
    </div>
  );

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:900}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:"100%",maxWidth:480,background:"linear-gradient(180deg,#1a1035 0%,#0d0a1e 100%)",borderRadius:"24px 24px 0 0",padding:"20px 20px 40px",border:`1px solid ${theme.cardBorder}`,borderBottom:"none",maxHeight:"92vh",overflowY:"auto"}}>
        <div style={{width:40,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)",margin:"0 auto 18px"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{fontSize:18,fontWeight:700,color:theme.text,fontFamily:theme.font}}>New Quest</div>
          <button onClick={onClose} style={{background:"none",border:"none",color:theme.textMuted,fontSize:20,cursor:"pointer",lineHeight:1}}>✕</button>
        </div>

        {/* Title — required */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:12,color:theme.textMuted,fontWeight:600,marginBottom:6,letterSpacing:1,textTransform:"uppercase"}}>Title <span style={{color:"#f87171"}}>*</span></div>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Short, punchy quest name" maxLength={60} style={{width:"100%",padding:"12px 14px",borderRadius:12,background:"rgba(255,255,255,0.07)",border:`1px solid ${!title.trim()&&submitted?"#f87171":theme.cardBorder}`,color:theme.text,fontSize:14,outline:"none",boxSizing:"border-box"}}/>
        </div>

        {/* Description — required */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:12,color:theme.textMuted,fontWeight:600,marginBottom:6,letterSpacing:1,textTransform:"uppercase"}}>Description <span style={{color:"#f87171"}}>*</span></div>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="What do they need to do? Be specific." rows={3} style={{width:"100%",padding:"12px 14px",borderRadius:12,background:"rgba(255,255,255,0.07)",border:`1px solid ${theme.cardBorder}`,color:theme.text,fontSize:14,outline:"none",resize:"none",boxSizing:"border-box"}}/>
        </div>

        {/* Tier */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:12,color:theme.textMuted,fontWeight:600,marginBottom:6,letterSpacing:1,textTransform:"uppercase"}}>Tier</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {Object.keys(TIERS).map(t => (
              <button key={t} onClick={()=>setTier(t)} style={{padding:"6px 14px",borderRadius:20,border:`1px solid ${tier===t?TIERS[t].color:theme.cardBorder}`,background:tier===t?TIERS[t].gradient:"transparent",color:tier===t?TIERS[t].color:theme.textMuted,fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
                <TierDot tier={t} size={7}/> {t}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:12,color:theme.textMuted,fontWeight:600,marginBottom:6,letterSpacing:1,textTransform:"uppercase"}}>Difficulty</div>
          <div style={{display:"flex",gap:6}}>
            {["Easy","Medium","Hard","Extreme"].map(d => (
              <button key={d} onClick={()=>setDifficulty(d)} style={{flex:1,padding:"8px 0",borderRadius:10,border:`1px solid ${difficulty===d?theme.accent:theme.cardBorder}`,background:difficulty===d?"rgba(255,255,255,0.1)":"transparent",color:difficulty===d?theme.accent:theme.textMuted,fontSize:11,fontWeight:600,cursor:"pointer"}}>
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Proof upload — required */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:12,color:theme.textMuted,fontWeight:600,marginBottom:6,letterSpacing:1,textTransform:"uppercase"}}>
            Photo / Video Proof <span style={{color:"#f87171"}}>*</span>
            <span style={{color:theme.textMuted,fontWeight:400,marginLeft:4,fontSize:11,textTransform:"none"}}>(required for completion)</span>
          </div>
          <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFile} style={{display:"none"}}/>
          {proof ? (
            <div style={{borderRadius:14,border:`1px solid ${theme.accent}55`,background:"rgba(255,255,255,0.04)",padding:"12px 14px",display:"flex",alignItems:"center",gap:10}}>
              {proof.type.startsWith("video") ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              )}
              <div style={{flex:1,fontSize:13,color:theme.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{proof.name}</div>
              <button onClick={()=>setProof(null)} style={{background:"none",border:"none",color:theme.textMuted,cursor:"pointer",fontSize:16,lineHeight:1}}>✕</button>
            </div>
          ) : (
            <button onClick={()=>fileRef.current.click()} style={{width:"100%",padding:"20px",borderRadius:14,border:`2px dashed ${theme.cardBorder}`,background:"rgba(255,255,255,0.03)",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:theme.textMuted}}>
              <span style={{color:theme.textMuted}}>{Icon.camera}</span>
              <span style={{fontSize:13,fontWeight:600}}>Tap to attach photo or video</span>
              <span style={{fontSize:11,color:theme.textMuted,opacity:0.7}}>This will be used as proof when completing the quest</span>
            </button>
          )}
        </div>

        {!canSubmit && (
          <div style={{fontSize:12,color:"#f87171",marginBottom:10,textAlign:"center"}}>
            {!title.trim()?"Quest needs a title. ":""}{!desc.trim()?"Add a description. ":""}{!proof?"Proof file required.":""}
          </div>
        )}

        <button onClick={()=>canSubmit&&setSubmitted(true)} style={{width:"100%",padding:"15px",borderRadius:16,border:"none",cursor:canSubmit?"pointer":"not-allowed",background:canSubmit?`linear-gradient(135deg,${theme.accent},${theme.secondary})`:"rgba(255,255,255,0.08)",color:canSubmit?"#000":theme.textMuted,fontSize:15,fontWeight:700,boxShadow:canSubmit?`0 0 20px ${theme.accentGlow}`:"none",transition:"all 0.2s"}}>
          Submit for Admin Review
        </button>
      </div>
    </div>
  );
};

// ─── QUEST COMPLETE MODAL ─────────────────────────────────────────────────────
const QuestModal = ({ quest, theme, onClose }) => {
  const [completing, setCompleting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [proofFile, setProofFile] = useState(null);
  const [note, setNote] = useState("");
  const fileRef = useRef();
  const t = TIERS[quest.tier];

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) setProofFile({ name: f.name, type: f.type });
  };

  if (submitted) return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:900,padding:24}}>
      <GlassCard theme={theme} glow style={{padding:32,textAlign:"center",maxWidth:320,width:"100%"}}>
        <div style={{width:64,height:64,borderRadius:"50%",background:"rgba(110,231,183,0.15)",border:"2px solid #6ee7b7",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          {Icon.check}
        </div>
        <div style={{fontSize:20,fontWeight:700,color:theme.text,marginBottom:8,fontFamily:theme.font}}>Submitted!</div>
        <div style={{fontSize:13,color:theme.textMuted,marginBottom:20,lineHeight:1.6}}>Pending admin review. You'll be notified when your completion is approved.</div>
        <button onClick={onClose} style={{width:"100%",padding:"14px",borderRadius:14,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${theme.accent},${theme.secondary})`,color:"#000",fontWeight:700,fontSize:14}}>
          Done
        </button>
      </GlassCard>
    </div>
  );

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:900}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:"100%",maxWidth:480,background:`linear-gradient(180deg,#1a1035 0%,#0d0a1e 100%)`,borderRadius:"24px 24px 0 0",padding:"20px 20px 40px",border:`1px solid ${theme.cardBorder}`,borderBottom:"none",maxHeight:"88vh",overflowY:"auto"}}>
        <div style={{width:40,height:4,borderRadius:2,background:"rgba(255,255,255,0.15)",margin:"0 auto 18px"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <TierBadge tier={quest.tier}/>
          <button onClick={onClose} style={{background:"none",border:"none",color:theme.textMuted,fontSize:20,cursor:"pointer",lineHeight:1}}>✕</button>
        </div>
        <div style={{fontSize:22,fontWeight:700,color:theme.text,marginBottom:6,fontFamily:theme.font}}>{quest.title}</div>
        <div style={{fontSize:13,color:theme.textMuted,marginBottom:18,lineHeight:1.6}}>{quest.desc}</div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:22}}>
          {[["XP Reward",`+${quest.xp}`,t.color],["Difficulty",quest.difficulty,theme.text],["Deadline",quest.daysLeft?`${quest.daysLeft}d`:"Open",theme.text]].map(([label,val,color])=>(
            <div key={label} style={{padding:"12px 8px",borderRadius:12,textAlign:"center",background:"rgba(255,255,255,0.06)",border:`1px solid ${theme.cardBorder}`}}>
              <div style={{fontSize:11,color:theme.textMuted,marginBottom:4}}>{label}</div>
              <div style={{fontSize:14,fontWeight:700,color}}>{val}</div>
            </div>
          ))}
        </div>

        {!completing ? (
          <button onClick={()=>setCompleting(true)} style={{width:"100%",padding:"16px",borderRadius:16,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${t.color},${theme.secondary})`,color:"#000",fontSize:15,fontWeight:700,boxShadow:`0 0 20px ${t.glow}`}}>
            Accept &amp; Complete Quest
          </button>
        ) : (
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{fontSize:14,fontWeight:700,color:theme.text}}>Submit Proof</div>

            {/* Proof upload — required */}
            <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFile} style={{display:"none"}}/>
            {proofFile ? (
              <div style={{borderRadius:12,border:`1px solid ${theme.accent}55`,background:"rgba(255,255,255,0.04)",padding:"12px 14px",display:"flex",alignItems:"center",gap:10}}>
                {Icon.imgPlaceholder(theme.accent)}
                <div style={{flex:1,fontSize:13,color:theme.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{proofFile.name}</div>
                <button onClick={()=>setProofFile(null)} style={{background:"none",border:"none",color:theme.textMuted,cursor:"pointer",fontSize:16}}>✕</button>
              </div>
            ) : (
              <button onClick={()=>fileRef.current.click()} style={{padding:"22px 0",borderRadius:14,border:`2px dashed ${theme.cardBorder}`,background:"rgba(255,255,255,0.03)",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:theme.textMuted,width:"100%"}}>
                <span style={{color:theme.textMuted}}>{Icon.camera}</span>
                <span style={{fontSize:13,fontWeight:600}}>Tap to attach photo or video</span>
                <span style={{fontSize:11,opacity:0.6}}>Required to submit</span>
              </button>
            )}

            <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Add a note about your completion (optional)…" style={{padding:"12px 14px",borderRadius:12,resize:"none",height:72,background:"rgba(255,255,255,0.07)",border:`1px solid ${theme.cardBorder}`,color:theme.text,fontSize:14,outline:"none"}}/>

            {!proofFile && <div style={{fontSize:12,color:"#f87171",textAlign:"center"}}>Photo or video proof is required</div>}

            <button onClick={()=>proofFile&&setSubmitted(true)} style={{width:"100%",padding:"15px",borderRadius:16,border:"none",cursor:proofFile?"pointer":"not-allowed",background:proofFile?`linear-gradient(135deg,${theme.accent},${theme.secondary})`:"rgba(255,255,255,0.08)",color:proofFile?"#000":theme.textMuted,fontSize:15,fontWeight:700,boxShadow:proofFile?`0 0 20px ${theme.accentGlow}`:"none",transition:"all 0.2s"}}>
              Submit for Review
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── FEED ─────────────────────────────────────────────────────────────────────
const FeedScreen = ({ theme }) => {
  const [likedPosts, setLikedPosts] = useState({});
  const [commentingOn, setCommentingOn] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [fullImg, setFullImg] = useState(null);
  const toggleLike = id => setLikedPosts(p=>({...p,[id]:!p[id]}));

  return (
    <div style={{padding:"0 0 90px"}}>
      <div style={{padding:"16px 16px 12px"}}>
        <div style={{fontSize:20,fontWeight:700,color:theme.text,fontFamily:theme.font}}>Adventure Feed</div>
        <div style={{fontSize:13,color:theme.textMuted}}>Latest completions from your crew</div>
      </div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:14}}>
        {MOCK_FEED.map(post=>{
          const t=TIERS[post.tier]; const liked=likedPosts[post.id];
          return (
            <GlassCard key={post.id} theme={theme} style={{padding:16}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <Avatar user={post.user} size={40}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:theme.text}}>{post.user.name}</div>
                  <div style={{fontSize:12,color:theme.textMuted}}>completed a quest · {post.time}</div>
                </div>
                <TierBadge tier={post.tier} small/>
              </div>
              <div style={{padding:"10px 14px",borderRadius:10,marginBottom:12,background:"rgba(255,255,255,0.05)",border:`1px solid ${theme.cardBorder}`}}>
                <div style={{fontSize:12,color:theme.textMuted,marginBottom:2}}>Quest completed</div>
                <div style={{fontSize:15,fontWeight:700,color:t.color,fontFamily:theme.font}}>{post.quest}</div>
                <div style={{fontSize:13,color:theme.accent,fontWeight:700,marginTop:4}}>+{post.xp} XP earned</div>
              </div>
              <div onClick={()=>setFullImg(post)} style={{height:200,borderRadius:12,marginBottom:12,background:`linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))`,border:`1px solid ${theme.cardBorder}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",boxShadow:`inset 0 0 30px ${t.glow}`}}>
                {Icon.imgPlaceholder(t.color)}
                <div style={{fontSize:11,color:theme.textMuted}}>Proof photo</div>
              </div>
              <div style={{display:"flex",gap:16,marginBottom:post.comments.length>0||commentingOn===post.id?12:0}}>
                <button onClick={()=>toggleLike(post.id)} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:liked?"#f87171":theme.textMuted,fontSize:13,padding:0,fontWeight:600}}>
                  {Icon.heart(liked,"#f87171")} {post.likes+(liked?1:0)}
                </button>
                <button onClick={()=>setCommentingOn(commentingOn===post.id?null:post.id)} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:theme.textMuted,fontSize:13,padding:0,fontWeight:600}}>
                  {Icon.chat} {post.comments.length}
                </button>
              </div>
              {post.comments.length>0&&(
                <div style={{borderTop:`1px solid ${theme.cardBorder}`,paddingTop:10,display:"flex",flexDirection:"column",gap:8}}>
                  {post.comments.map((c,i)=>(
                    <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                      <Avatar user={c.user} size={26}/>
                      <div style={{flex:1,background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"6px 10px"}}>
                        <div style={{fontSize:12,fontWeight:700,color:theme.text}}>{c.user.name} <span style={{color:theme.textMuted,fontWeight:400}}>· {c.time}</span></div>
                        <div style={{fontSize:13,color:theme.textMuted}}>{c.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {commentingOn===post.id&&(
                <div style={{display:"flex",gap:8,marginTop:10}}>
                  <input value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Add a comment…" style={{flex:1,padding:"8px 12px",borderRadius:10,background:"rgba(255,255,255,0.07)",border:`1px solid ${theme.cardBorder}`,color:theme.text,fontSize:13,outline:"none"}}/>
                  <button onClick={()=>{setCommentText("");setCommentingOn(null);}} style={{padding:"8px 14px",borderRadius:10,border:"none",cursor:"pointer",background:theme.accent,color:"#000",fontWeight:700,fontSize:12}}>Send</button>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
      {fullImg&&(
        <div onClick={()=>setFullImg(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.95)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:999,gap:12}}>
          {Icon.imgPlaceholder(TIERS[fullImg.tier].color)}
          <div style={{fontSize:13,color:"rgba(255,255,255,0.4)"}}>Tap to close</div>
        </div>
      )}
    </div>
  );
};

// ─── LEADERBOARD ─────────────────────────────────────────────────────────────
const LeaderboardScreen = ({ theme }) => {
  const [period, setPeriod] = useState("All-time");
  const podiumOrder = [MOCK_USERS[1], MOCK_USERS[0], MOCK_USERS[2]];
  const podiumHeights = [100,130,80];
  const podiumColors = ["#9ca3af","#f5a623","#cd7f32"];
  const podiumRankColors = ["#9ca3af","#f5a623","#cd7f32"];
  const podiumLabels = ["2nd","1st","3rd"];

  return (
    <div style={{padding:"0 0 90px"}}>
      <div style={{padding:"16px 16px 12px"}}>
        <div style={{fontSize:20,fontWeight:700,color:theme.text,fontFamily:theme.font}}>Leaderboard</div>
        <div style={{fontSize:13,color:theme.textMuted}}>Who's on top?</div>
      </div>
      <div style={{display:"flex",gap:8,padding:"0 16px",marginBottom:20}}>
        {["Weekly","Monthly","All-time"].map(p=>(
          <button key={p} onClick={()=>setPeriod(p)} style={{flex:1,padding:"8px 0",borderRadius:20,border:"none",cursor:"pointer",background:period===p?theme.accent:"rgba(255,255,255,0.07)",color:period===p?"#000":theme.textMuted,fontSize:12,fontWeight:700,transition:"all 0.15s"}}>{p}</button>
        ))}
      </div>
      {/* Podium */}
      <div style={{display:"flex",justifyContent:"center",alignItems:"flex-end",gap:10,padding:"0 20px",marginBottom:20}}>
        {podiumOrder.map((u,i)=>(
          <div key={u.id} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
            <Avatar user={u} size={38}/>
            <div style={{fontSize:12,fontWeight:700,color:theme.text,textAlign:"center"}}>{u.name}</div>
            <div style={{fontSize:10,color:theme.textMuted}}>Lv.{u.level}</div>
            <div style={{width:"100%",borderRadius:"8px 8px 0 0",height:podiumHeights[i],display:"flex",alignItems:"center",justifyContent:"center",background:`linear-gradient(180deg,${podiumColors[i]}40,${podiumColors[i]}18)`,border:`1px solid ${podiumColors[i]}55`,borderBottom:"none"}}>
              <div style={{fontSize:13,fontWeight:700,color:podiumRankColors[i]}}>{podiumLabels[i]}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:10}}>
        {MOCK_USERS.map((u,i)=>(
          <GlassCard key={u.id} theme={theme} style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12}} glow={i===0}>
            <div style={{width:28,textAlign:"center",fontSize:13,fontWeight:700,color:i<3?podiumColors[i]:theme.textMuted}}>
              {i===0?"#1":i===1?"#2":i===2?"#3":`#${i+1}`}
            </div>
            <Avatar user={u} size={40}/>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:700,color:theme.text}}>{u.name}</div>
              <div style={{fontSize:12,color:theme.textMuted}}>{u.title} · {u.completed} quests</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:14,fontWeight:700,color:theme.accent}}>Lv.{u.level}</div>
              <div style={{fontSize:12,color:theme.textMuted}}>{u.xp} XP</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

// ─── PROFILE ──────────────────────────────────────────────────────────────────
const ProfileScreen = ({ theme }) => {
  const [tab, setTab] = useState("Library");
  const tabs = ["Library","Feed","Gallery","Achievements"];

  return (
    <div style={{padding:"0 0 90px"}}>
      {/* Header */}
      <div style={{padding:"20px 16px 14px",background:`linear-gradient(180deg,${theme.accentGlow} 0%,transparent 100%)`}}>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:14}}>
          <Avatar user={ME} size={72}/>
          <div style={{flex:1}}>
            <div style={{fontSize:22,fontWeight:700,color:theme.text,fontFamily:theme.font}}>{ME.name}</div>
            <div style={{fontSize:13,color:theme.accent,marginBottom:6}}>{ME.title}</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <span style={{padding:"3px 10px",borderRadius:20,background:"rgba(255,255,255,0.08)",fontSize:12,color:theme.textMuted}}>Level {ME.level}</span>
              <span style={{padding:"3px 10px",borderRadius:20,background:"rgba(255,255,255,0.08)",fontSize:12,color:theme.textMuted,display:"flex",alignItems:"center",gap:4}}>
                <span style={{color:theme.accent}}>{Icon.bolt}</span> {ME.streak} day streak
              </span>
            </div>
          </div>
        </div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{fontSize:12,color:theme.textMuted}}>XP Progress</span>
            <span style={{fontSize:12,color:theme.accent,fontWeight:700}}>{ME.xp} / {ME.xpNext}</span>
          </div>
          <XPBar current={ME.xp} max={ME.xpNext} accent={theme.accent}/>
        </div>
      </div>

      {/* Stats row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,padding:"0 16px",marginBottom:16}}>
        {[
          ["Completed", ME.completed, theme.accent],
          ["Streak", `${ME.streak}d`, "#fb923c"],
          ["Rank", `#${ME.rank}`, "#fbbf24"],
        ].map(([label,val,color])=>(
          <GlassCard key={label} theme={theme} style={{padding:"14px 8px",textAlign:"center"}}>
            <div style={{fontSize:18,fontWeight:700,color}}>{val}</div>
            <div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>{label}</div>
          </GlassCard>
        ))}
      </div>

      {/* Tabs */}
      <div style={{display:"flex",borderBottom:`1px solid ${theme.cardBorder}`,margin:"0 16px",marginBottom:14}}>
        {tabs.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"10px 0",background:"none",border:"none",cursor:"pointer",color:tab===t?theme.accent:theme.textMuted,fontSize:12,fontWeight:tab===t?700:500,borderBottom:tab===t?`2px solid ${theme.accent}`:"2px solid transparent",marginBottom:-1,transition:"all 0.15s"}}>
            {t}
          </button>
        ))}
      </div>

      <div style={{padding:"0 16px"}}>
        {/* LIBRARY — completed quests */}
        {tab==="Library"&&(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div style={{fontSize:12,color:theme.textMuted,marginBottom:4}}>All your approved completions</div>
            {COMPLETED_QUESTS.map(q=>{
              const t=TIERS[q.tier];
              return (
                <GlassCard key={q.id} theme={theme} style={{padding:14,position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,right:0,width:60,height:60,background:`radial-gradient(circle,${t.glow} 0%,transparent 70%)`,pointerEvents:"none"}}/>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                    <TierBadge tier={q.tier} small/>
                    <div style={{fontSize:11,color:theme.textMuted}}>{q.completedAt}</div>
                  </div>
                  <div style={{fontSize:15,fontWeight:700,color:theme.text,marginBottom:4,fontFamily:theme.font}}>{q.title}</div>
                  {q.note&&<div style={{fontSize:12,color:theme.textMuted,marginBottom:8,lineHeight:1.4,fontStyle:"italic"}}>"{q.note}"</div>}
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:36,height:36,borderRadius:8,background:`${t.glow}`,border:`1px solid ${t.color}44`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {Icon.imgPlaceholder(t.color)}
                    </div>
                    <div style={{fontSize:12,color:t.color,fontWeight:700}}>+{q.xp} XP earned</div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}

        {tab==="Feed"&&(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {MOCK_FEED.slice(0,3).map(post=>(
              <GlassCard key={post.id} theme={theme} style={{padding:14,display:"flex",gap:12,alignItems:"center"}}>
                <div style={{width:44,height:44,borderRadius:10,background:`${TIERS[post.tier].glow}`,border:`1px solid ${TIERS[post.tier].color}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {Icon.imgPlaceholder(TIERS[post.tier].color)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:theme.text}}>{post.quest}</div>
                  <div style={{fontSize:12,color:theme.textMuted}}>{post.time}</div>
                  <div style={{fontSize:12,color:theme.accent,fontWeight:700,marginTop:2}}>+{post.xp} XP</div>
                </div>
                <TierBadge tier={post.tier} small/>
              </GlassCard>
            ))}
          </div>
        )}

        {tab==="Gallery"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {MOCK_FEED.concat(MOCK_FEED).slice(0,6).map((post,i)=>(
              <div key={i} style={{aspectRatio:"1",borderRadius:14,background:"linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))",border:`1px solid ${theme.cardBorder}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",boxShadow:`inset 0 0 20px ${TIERS[post.tier].glow}`,gap:6}}>
                {Icon.imgPlaceholder(TIERS[post.tier].color)}
                <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"4px 8px",background:"rgba(0,0,0,0.6)",fontSize:9,color:theme.textMuted}}>{post.quest}</div>
              </div>
            ))}
          </div>
        )}

        {tab==="Achievements"&&(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {ACHIEVEMENTS.map(a=>(
              <GlassCard key={a.id} theme={theme} style={{padding:14,display:"flex",gap:12,alignItems:"center",opacity:a.unlocked?1:0.4}}>
                <div style={{width:40,height:40,borderRadius:10,background:a.unlocked?`${a.color}22`:"rgba(255,255,255,0.05)",border:`1px solid ${a.unlocked?a.color+"55":"rgba(255,255,255,0.1)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {Icon.star(a.unlocked,a.color)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:theme.text}}>{a.name}</div>
                  <div style={{fontSize:12,color:theme.textMuted}}>{a.desc}</div>
                </div>
                {a.unlocked&&<span style={{color:"#6ee7b7"}}>{Icon.check}</span>}
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
const SettingsScreen = ({ theme, currentTheme, onThemeChange }) => {
  const unread = NOTIFICATIONS.filter(n=>!n.read).length;
  const notifIcons = {
    success:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    comment:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    like:   <svg width="16" height="16" viewBox="0 0 24 24" fill="#f87171" stroke="#f87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    level:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>,
    achieve:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  };
  return (
    <div style={{padding:"0 16px 90px"}}>
      <div style={{padding:"16px 0 12px"}}>
        <div style={{fontSize:20,fontWeight:700,color:theme.text,fontFamily:theme.font}}>Settings</div>
      </div>
      <div style={{marginBottom:20}}>
        <SectionLabel theme={theme}>
          Notifications{unread>0&&<span style={{background:"#f87171",color:"#fff",borderRadius:10,padding:"1px 6px",fontSize:10,marginLeft:6}}>{unread}</span>}
        </SectionLabel>
        <GlassCard theme={theme} style={{padding:4}}>
          {NOTIFICATIONS.map((n,i)=>(
            <div key={n.id} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 14px",borderBottom:i<NOTIFICATIONS.length-1?`1px solid ${theme.cardBorder}`:"none",opacity:n.read?0.6:1}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,0.07)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{notifIcons[n.type]}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,color:theme.text}}>{n.text}</div>
                <div style={{fontSize:11,color:theme.textMuted}}>{n.time}</div>
              </div>
              {!n.read&&<div style={{width:8,height:8,borderRadius:"50%",background:theme.accent,flexShrink:0}}/>}
            </div>
          ))}
        </GlassCard>
      </div>
      <div style={{marginBottom:20}}>
        <SectionLabel theme={theme}>Theme</SectionLabel>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {Object.entries(THEMES).map(([key,t])=>(
            <GlassCard key={key} theme={theme} onClick={()=>onThemeChange(key)} glow={currentTheme===key} style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12,border:currentTheme===key?`1px solid ${theme.accent}`:`1px solid ${theme.cardBorder}`}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:t.accent,boxShadow:`0 0 10px ${t.accentGlow}`,flexShrink:0}}/>
              <div style={{flex:1,fontSize:14,fontWeight:700,color:theme.text}}>{t.name}</div>
              {currentTheme===key&&<span style={{color:theme.accent}}>{Icon.check}</span>}
            </GlassCard>
          ))}
        </div>
      </div>
      <div>
        <SectionLabel theme={theme}>Account</SectionLabel>
        <GlassCard theme={theme} style={{padding:4}}>
          {["Edit Profile","Change Password","Privacy Settings","Sign Out"].map((item,i,arr)=>(
            <div key={item} style={{padding:"14px 16px",fontSize:14,color:item==="Sign Out"?"#f87171":theme.text,borderBottom:i<arr.length-1?`1px solid ${theme.cardBorder}`:"none",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              {item} <span style={{color:theme.textMuted}}>›</span>
            </div>
          ))}
        </GlassCard>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SideQuestApp() {
  const [themeKey, setThemeKey] = useState("fantasy");
  const [tab, setTab] = useState("home");
  const [openQuest, setOpenQuest] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const theme = THEMES[themeKey];

  useEffect(()=>{ injectFonts(); },[]);

  const NAV = [
    { id:"home",        label:"Home",    icon:Icon.home    },
    { id:"feed",        label:"Feed",    icon:Icon.feed    },
    { id:"leaderboard", label:"Ranks",   icon:Icon.ranks   },
    { id:"profile",     label:"Profile", icon:Icon.profile },
    { id:"settings",    label:"More",    icon:Icon.settings},
  ];

  return (
    <div style={{minHeight:"100vh",maxWidth:480,margin:"0 auto",background:theme.bg,fontFamily:"Inter,sans-serif",position:"relative",overflowX:"hidden"}}>
      {/* Ambient orbs */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0}}>
        <div style={{position:"absolute",top:"-20%",left:"-10%",width:300,height:300,borderRadius:"50%",background:`radial-gradient(circle,${theme.accentGlow} 0%,transparent 70%)`,filter:"blur(40px)"}}/>
        <div style={{position:"absolute",bottom:"10%",right:"-15%",width:250,height:250,borderRadius:"50%",background:`radial-gradient(circle,${theme.accentGlow.replace("0.4","0.2").replace("0.35","0.18")} 0%,transparent 70%)`,filter:"blur(50px)"}}/>
      </div>

      {/* Header — SideQuest centred, bell + avatar right */}
      <div style={{position:"sticky",top:0,zIndex:50,background:theme.headerBg,backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderBottom:`1px solid ${theme.cardBorder}`,padding:"13px 16px",display:"flex",alignItems:"center"}}>
        {/* Left spacer = same width as right icons so title is truly centred */}
        <div style={{width:64,flexShrink:0}}/>
        <div style={{flex:1,textAlign:"center",fontSize:17,fontWeight:800,color:theme.accent,fontFamily:theme.font,letterSpacing:1}}>
          SideQuest
        </div>
        <div style={{width:64,display:"flex",justifyContent:"flex-end",alignItems:"center",gap:12,flexShrink:0}}>
          <div style={{position:"relative",color:theme.textMuted}}>
            {Icon.bell}
            <div style={{position:"absolute",top:-4,right:-4,width:16,height:16,borderRadius:"50%",background:"#f87171",color:"#fff",fontSize:9,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>2</div>
          </div>
          <Avatar user={ME} size={30}/>
        </div>
      </div>

      {/* Content */}
      <div style={{position:"relative",zIndex:1}}>
        {tab==="home"        && <HomeScreen theme={theme} onQuestOpen={setOpenQuest} onCreateQuest={()=>setCreateOpen(true)}/>}
        {tab==="feed"        && <FeedScreen theme={theme}/>}
        {tab==="leaderboard" && <LeaderboardScreen theme={theme}/>}
        {tab==="profile"     && <ProfileScreen theme={theme}/>}
        {tab==="settings"    && <SettingsScreen theme={theme} currentTheme={themeKey} onThemeChange={setThemeKey}/>}
      </div>

      {/* Bottom nav */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:theme.navBg,backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:`1px solid ${theme.cardBorder}`,display:"flex",zIndex:100,paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setTab(n.id)} style={{flex:1,padding:"10px 0",background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,opacity:tab===n.id?1:0.4,transition:"opacity 0.15s",color:tab===n.id?theme.accent:theme.textMuted}}>
            <div style={{filter:tab===n.id?`drop-shadow(0 0 5px ${theme.accent})`:"none",transition:"filter 0.15s"}}>{n.icon}</div>
            <div style={{fontSize:10,fontWeight:600,color:tab===n.id?theme.accent:theme.textMuted}}>{n.label}</div>
            {tab===n.id&&<div style={{width:4,height:4,borderRadius:"50%",background:theme.accent,boxShadow:`0 0 6px ${theme.accent}`}}/>}
          </button>
        ))}
      </div>

      {openQuest && <QuestModal quest={openQuest} theme={theme} onClose={()=>setOpenQuest(null)}/>}
      {createOpen && <CreateQuestModal theme={theme} onClose={()=>setCreateOpen(false)}/>}
    </div>
  );
}
