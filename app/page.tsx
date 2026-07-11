"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Clock3,
  Flame, Heart, MapPin, Pencil, RotateCcw, Share2, Sparkles, Star,
  Ticket, TrainFront, Trophy, Users, X, Zap,
} from "lucide-react";

type Score = { xp: number; hearts: number; chaos: number; memories: number };
type Reward = Partial<Score>;

const INITIAL_SCORE: Score = { xp: 420, hearts: 80, chaos: 65, memories: 12 };
const traits = [
  "THE NAVIGATOR", "THE FOOD DESTROYER", "THE REEL DIRECTOR",
  "THE ALWAYS-LATE ONE", "THE HUMAN GOOGLE MAP", "THE ‘ONE MORE PHOTO’ PERSON",
];
const hotelData = [
  { id: "pearl", no: "01", name: "PEARL PALACE HERITAGE", area: "HERITAGE QUARTER", vibe: "AESTHETIC HERITAGE", tag: "OUR VIBE PICK", score: "📸 95  ·  ❤️ 90", best: ["Jaipur photos", "Squad-trip atmosphere", "Heritage interiors"] },
  { id: "sunday", no: "02", name: "SUNDAY HOTEL JAIPUR", area: "C SCHEME", vibe: "MODERN CITY ESCAPE", tag: "CITY MODE", score: "🔥 90", best: ["Modern rooms", "Central-city energy", "Young group vibe"] },
  { id: "umaid", no: "03", name: "UMAID MAHAL", area: "BANI PARK", vibe: "ROYAL ON A BUDGET", tag: "ROYAL MODE", score: "👑 85", best: ["Heritage atmosphere", "Traditional Jaipur aesthetic", "Group stay"] },
];
const wrappedSlides = [
  { kicker: "01 / 06", title: "YOU SPENT\n48 HOURS\nIN JAIPUR.", note: "The camera roll will need its own hard drive." },
  { kicker: "02 / 06", title: "YOUR SQUAD\nWALKED A LOT.", stat: "24,891 STEPS", note: "Mostly in search of food and one missing auto." },
  { kicker: "03 / 06", title: "YOUR TOP FOOD", stat: "PYAAZ KACHORI", note: "An unhealthy emotional attachment was formed." },
  { kicker: "04 / 06", title: "YOUR MOST\nUSED PHRASE", stat: "“EK PHOTO AUR.”", note: "Said 43 times. Meant every time." },
  { kicker: "05 / 06", title: "YOUR GROUP ENERGY", stat: "87% CHAOS", note: "8% snacks · 5% finding autos" },
  { kicker: "06 / 06", title: "YOUR JAIPUR ERA", stat: "PINK CITY LEGENDS", note: "No notes. Only memories." },
];

const fade = { initial: { opacity: 0, y: 38 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] as const } };

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <motion.div className="section-title" {...fade}>
    <div className="eyebrow"><span>{eyebrow}</span><i /></div>
    <h2>{title}</h2>{copy && <p>{copy}</p>}
  </motion.div>;
}

function RewardPill({ children }: { children: React.ReactNode }) { return <span className="reward-pill">{children}</span>; }

function ActionButton({ done, onClick, children, disabled = false }: { done?: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .97 }} className={`action-btn ${done ? "done" : ""}`} onClick={onClick} disabled={disabled}>
    {done ? <Check size={16} /> : <Zap size={16} />}{children}
  </motion.button>;
}

function TicketCard({ returnTrip = false, stamped, onStamp }: { returnTrip?: boolean; stamped?: boolean; onStamp?: () => void }) {
  return <motion.button className={`ticket-card ${returnTrip ? "return" : ""}`} onClick={onStamp} whileHover={{ rotate: returnTrip ? 1 : -1, scale: 1.01 }} whileTap={{ scale: .985 }} aria-label={returnTrip ? "Return train ticket" : "Stamp boarding pass"}>
    <div className="ticket-main">
      <div className="ticket-top"><span>{returnTrip ? "THE REALITY EXPRESS" : "PINK CITY EXPRESS"}</span><TrainFront size={19} /></div>
      <div className="ticket-route"><strong>{returnTrip ? "JAI" : "DEL"}</strong><div><span>{returnTrip ? "JAIPUR" : "NEW DELHI"}</span><ArrowRight /></div><strong>{returnTrip ? "DEL" : "JAI"}</strong></div>
      <div className="ticket-grid">
        <div><small>DATE</small><b>{returnTrip ? "10 AUG 2026" : "08 AUG 2026"}</b></div>
        <div><small>TRAVELERS</small><b>06 PLAYERS</b></div>
        <div><small>COACH</small><b>{returnTrip ? "MONDAY AM" : "CHAOS CLASS"}</b></div>
        <div><small>STATUS</small><b>{returnTrip ? "REALITY INCOMING" : "ADVENTURE CONFIRMED"}</b></div>
      </div>
      <div className="barcode" />
      {stamped && <motion.div initial={{ opacity: 0, scale: 1.7, rotate: -18 }} animate={{ opacity: 1, scale: 1, rotate: -8 }} className="stamp">{returnTrip ? "ADVENTURE COMPLETE" : "TRIP STARTED"}</motion.div>}
    </div>
    <div className="ticket-stub"><Ticket /><span>SEAT</span><b>{returnTrip ? "HOME" : "WHO CARES"}</b><small>{returnTrip ? "05:45 AM" : "06:10 AM"}</small></div>
  </motion.button>;
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [score, setScore] = useState<Score>(INITIAL_SCORE);
  const [completed, setCompleted] = useState<string[]>([]);
  const [names, setNames] = useState(["PLAYER 01", "PLAYER 02", "PLAYER 03", "PLAYER 04", "PLAYER 05", "PLAYER 06"]);
  const [playerTraits, setPlayerTraits] = useState(traits);
  const [hotel, setHotel] = useState("");
  const [foods, setFoods] = useState<string[]>([]);
  const [photos, setPhotos] = useState<number[]>([]);
  const [market, setMarket] = useState<string[]>([]);
  const [dinner, setDinner] = useState("ROOFTOP");
  const [amber, setAmber] = useState<string[]>([]);
  const [thali, setThali] = useState<string[]>([]);
  const [rainPlan, setRainPlan] = useState<"continue" | "rain" | "">("");
  const [duoMissions, setDuoMissions] = useState<number[]>([]);
  const [escape, setEscape] = useState<string[]>([]);
  const [wrapped, setWrapped] = useState(false);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pink-city-escape");
      if (saved) { const d = JSON.parse(saved); setScore(d.score || INITIAL_SCORE); setCompleted(d.completed || []); setNames(d.names || names); setHotel(d.hotel || ""); }
    } catch { /* private mode */ }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    localStorage.setItem("pink-city-escape", JSON.stringify({ score, completed, names, hotel }));
  }, [score, completed, names, hotel]);

  const award = (id: string, reward: Reward, message?: string) => {
    if (completed.includes(id)) return;
    setCompleted(v => [...v, id]);
    setScore(s => ({ xp: s.xp + (reward.xp || 0), hearts: s.hearts + (reward.hearts || 0), chaos: s.chaos + (reward.chaos || 0), memories: s.memories + (reward.memories || 0) }));
    if (message) { setToast(message); setTimeout(() => setToast(""), 2400); }
  };
  const toggle = (value: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, total: number, id: string, reward: Reward, message: string) => {
    if (list.includes(value)) return;
    const next = [...list, value]; setList(next); if (next.length === total) award(id, reward, message);
  };
  const progress = Math.min(100, Math.round((completed.length / 16) * 100));
  const share = async () => {
    const text = `Pink City Chaos Club — ${score.xp} XP · ${score.hearts} hearts · ${score.chaos} chaos · ${score.memories} memories`;
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard unavailable */ }
    setToast("SQUAD SCORE COPIED."); setTimeout(() => setToast(""), 2400);
  };
  const replay = () => { localStorage.removeItem("pink-city-escape"); window.location.reload(); };
  const badges = useMemo(() => [
    ["🥟", "CARB LOADING", completed.includes("foods")], ["📸", "FRAME HUNTERS", completed.includes("photos")],
    ["🏰", "FORT RAIDERS", completed.includes("amber")], ["👑", "THALI DESTROYERS", completed.includes("thali")],
    ["🌇", "SUNSET CHASERS", completed.includes("sunset")], ["❤️", "SQUAD CHAOS SURVIVORS", completed.includes("duos")],
  ], [completed]);

  return <main>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }}><Sparkles size={17} />{toast}</motion.div>}</AnimatePresence>

    <section className="hero" id="top">
      <div className="hero-noise" /><div className="hero-arch arch-one" /><div className="hero-arch arch-two" />
      <motion.div className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <motion.div className="cold-open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>
          <span>DELHI</span><i /><span>08 AUG · 05:15 AM</span>
        </motion.div>
        <motion.p className="tiny-joke" initial={{ opacity: 0 }} animate={{ opacity: .72 }} transition={{ delay: .8 }}>6 people are questioning why they booked a morning train.</motion.p>
        <motion.div initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: .9, ease: [0.22,1,.36,1] }}>
          <div className="hero-kicker">A 48-HOUR MULTIPLAYER TRAVEL GAME</div>
          <h1>PINK CITY<br/><em>ESCAPE</em></h1>
          <div className="hero-sub"><span>WE LEFT DELHI FOR 48 HOURS.</span><b>THINGS ESCALATED.</b></div>
          <div className="hero-meta"><span>6 FRIENDS</span><span>6 PLAYERS</span><span>1 PINK CITY</span></div>
          <motion.button className="enter-btn" onClick={() => { setEntered(true); document.querySelector("#boarding")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }} whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }}>ENTER THE CHAOS <ArrowDown size={18}/></motion.button>
        </motion.div>
      </motion.div>
      <motion.div className="jaipur-stamp" animate={reduceMotion ? {} : { rotate: [8, 11, 8] }} transition={{ repeat: Infinity, duration: 3 }}>JAIPUR<br/><b>08·08·26</b></motion.div>
      <div className="scroll-cue">SCROLL TO DEPART <ArrowDown size={14}/></div>
    </section>

    <div className="ticker"><div>DELHI → JAIPUR • 6 PLAYERS ONLINE • MONSOON MODE • CHAOS CLASS • DELHI → JAIPUR • 6 PLAYERS ONLINE • MONSOON MODE • CHAOS CLASS •</div></div>

    <section className="cream-section boarding" id="boarding">
      <SectionTitle eyebrow="001 / DEPARTURE" title="THE WEEKEND HAS A BOARDING PASS." copy="Tap the ticket. Officially commit to the bit." />
      <TicketCard stamped={completed.includes("ticket")} onStamp={() => award("ticket", { chaos: 25 }, "+25 CHAOS · TRIP STARTED")} />
      <div className="train-plan">
        <div><small>OUTBOUND · SAT 08 AUG</small><b>AJMER SHATABDI</b><span>NEW DELHI <strong>06:10</strong> → JAIPUR · MORNING</span></div>
        <div><small>RETURN · MON 10 AUG</small><b>JAIPUR–DELHI DOUBLE DECKER</b><span>JAIPUR <strong>05:45</strong> → DELHI <strong>10:25</strong></span></div>
      </div>
      <p className="disclaimer">Train timings, availability and seat inventory must be verified live before booking.</p>
    </section>

    <section className="maroon-section lobby">
      <SectionTitle eyebrow="002 / MULTIPLAYER LOBBY" title="MEET THE CHAOS CLUB" copy="Six friends. Six editable identities. One shared lack of a plan." />
      <div className="online"><span /> 6 PLAYERS ONLINE <b>·</b> PINK CITY CHAOS CLUB</div>
      <div className="player-grid">
        {names.map((name, i) => <motion.div className="player-card" key={i} layout whileHover={{ y: -7 }}>
          <div className={`avatar avatar-${i+1}`}><img src={`/players/player-${String(i+1).padStart(2,"0")}.webp`} alt={`${name} cartoon portrait`} /><span>{String(i+1).padStart(2,"0")}</span></div>
          <small>SQUAD MATE {String(i+1).padStart(2,"0")}</small>
          <label><input value={name} onChange={e => setNames(v => v.map((n,j) => j===i ? e.target.value.toUpperCase() : n))} aria-label={`Edit player ${i+1} name`} /><Pencil size={13}/></label>
          <b>{playerTraits[i]}</b>
        </motion.div>)}
      </div>
      <button className="outline-btn" onClick={() => setPlayerTraits(v => [...v.slice(1), v[0]])}><RotateCcw size={16}/> RANDOMIZE PERSONALITIES</button>
    </section>

    <section className="cream-section hotels">
      <SectionTitle eyebrow="003 / BASE CAMP" title="CHOOSE YOUR JAIPUR BASE CAMP" copy="Three rooms. Six people. Zero plans to sleep early." />
      <div className="hotel-grid">{hotelData.map(h => <motion.button key={h.id} className={`hotel-card ${hotel===h.id ? "selected" : ""}`} onClick={() => { setHotel(h.id); award("hotel", { hearts: 15 }, "BASE CAMP LOCKED"); }} whileHover={{ y: -6 }}>
        <div className="hotel-num">OPTION {h.no}<span>{h.tag}</span></div><div className="hotel-art"><div className="mini-arch"/><b>{h.area}</b></div>
        <h3>{h.name}</h3><p>{h.vibe}</p><ul>{h.best.map(x=><li key={x}><Check size={13}/>{x}</li>)}</ul><strong>{h.score}</strong>
        <div className="hotel-lock">{hotel===h.id ? <><Check/> BASE CAMP LOCKED</> : "SELECT BASE CAMP"}</div>
      </motion.button>)}</div>
      <div className="stay-facts"><span>3 DOUBLE ROOMS</span><span>2 NIGHTS</span><span>6 TRAVELERS</span></div>
      <p className="disclaimer">Confirm current room availability, rates, check-in rules and guest ID policies directly before booking.</p>
    </section>

    <section className="day-header day-one"><div className="day-big">01</div><motion.div {...fade}><div className="eyebrow light"><span>SATURDAY · 08 AUG</span><i/></div><h2>FROM TRAIN FACE<br/>TO <em>PINK CITY.</em></h2><p>Sleep deprived. Overconfident. Ready.</p><div className="difficulty"><span>DIFFICULTY · MEDIUM</span><span>🌧 MONSOON MODE AVAILABLE</span></div></motion.div></section>

    <section className="quest-section cream-section">
      <div className="quest-split">
        <motion.article className="quest-card feature" {...fade}><div className="quest-no">QUEST 01 · ARRIVAL</div><div className="quest-icon">🚉</div><h3>WE MADE IT.</h3><p>Get all six people off the train with all bags.</p><ul className="mission-list"><li>6 humans</li><li>6 phones</li><li>3 group arguments avoided</li><li>All bags recovered</li></ul><div className="rewards"><RewardPill>+50 XP</RewardPill><RewardPill>+20 CHAOS</RewardPill></div><ActionButton done={completed.includes("arrival")} onClick={() => award("arrival",{xp:50,chaos:20},"STATISTICALLY IMPRESSIVE.")}>EVERYONE SURVIVED</ActionButton></motion.article>
        <motion.article className="quest-card peach" {...fade}><div className="quest-no">QUEST 02 · AROUND 11 AM</div><div className="quest-icon">🪞</div><h3>DROP THE BAGS</h3><p>Reach base camp, drop luggage and attempt to look alive.</p><div className="mini-mission">MINI MISSION <b>Take the first group mirror selfie.</b></div><RewardPill>+25 MEMORIES</RewardPill><ActionButton done={completed.includes("selfie")} onClick={() => award("selfie",{memories:25},"MIRROR SELFIE SECURED.")}>SELFIE SECURED</ActionButton></motion.article>
      </div>

      <motion.article className="food-quest" {...fade}><div className="food-copy"><div className="quest-no">QUEST 03 · RAWAT MISHTHAN BHANDAR</div><h3>KACHORI<br/>BEFORE CULTURE</h3><p>The squad must try all three Jaipur essentials. No spectators.</p><div className="food-progress"><span>{foods.length} / 3 ESSENTIALS</span><i><b style={{width:`${foods.length/3*100}%`}}/></i></div>{completed.includes("foods") && <motion.div className="badge-unlock" initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}}>🥟 BADGE UNLOCKED · CARB LOADING CHAMPIONS</motion.div>}</div><div className="food-cards">{["PYAAZ KACHORI","MAWA KACHORI","MASALA CHAI"].map((x,i)=><motion.button key={x} className={foods.includes(x)?"picked":""} onClick={()=>toggle(x,foods,setFoods,3,"foods",{xp:100,chaos:30},"BADGE UNLOCKED · CARB LOADING CHAMPIONS")} whileTap={{scale:.95}}><span>{["🥟","🥮","☕"][i]}</span><b>{x}</b><small>{foods.includes(x)?"TASTED ✓":"TAP TO TASTE"}</small></motion.button>)}</div></motion.article>

      <motion.article className="photo-quest" {...fade}><div className="photo-art"><div className="hawa-windows">{Array.from({length:15}).map((_,i)=><i key={i}/>)}</div><span>HAWA MAHAL · AFTERNOON</span></div><div className="photo-copy"><div className="quest-no">QUEST 04 · PHOTO MISSION</div><h3>THE MAIN<br/>CHARACTER SHOT</h3><p>Jaipur’s iconic pink façade. Six people. Approximately 400 photos.</p><b className="challenge-label">DUO CHALLENGE</b>{[1,2,3].map(n=><button key={n} className={`duo-check ${photos.includes(n)?"checked":""}`} onClick={()=>{if(!photos.includes(n)){const next=[...photos,n];setPhotos(next);if(next.length===3)award("photos",{xp:75,hearts:60,memories:30},"INSTAGRAM IS NOW SAFE.")}}}><span>PHOTO DUO 0{n}</span><b>{photos.includes(n)?"PHOTO SECURED":"PHOTO MISSING"}</b>{photos.includes(n)?<Check/>:<span className="circle"/>}</button>)}<div className="rewards"><RewardPill>+75 XP</RewardPill><RewardPill>+60 HEARTS</RewardPill><RewardPill>+30 MEMORIES</RewardPill></div></div></motion.article>

      <div className="quest-split">
        <motion.article className="quest-card royal" {...fade}><div className="quest-no">QUEST 05 · CITY PALACE</div><div className="quest-icon">👑</div><h3>ACCIDENTALLY ROYAL</h3><p>Find the most aesthetic gate. Vote for today’s most unreasonably royal photo duo.</p><div className="vote-row">{[1,2,3].map(n=><button key={n} onClick={()=>award("royal",{hearts:50},`DUO 0${n} · ROYAL DUO OF THE DAY`)}>D0{n}</button>)}</div>{completed.includes("royal")&&<div className="winner">ROYAL DUO OF THE DAY 👑</div>}</motion.article>
        <motion.article className="quest-card market" {...fade}><div className="quest-no">EVENING QUEST · JOHARI BAZAAR</div><div className="quest-icon">🛍️</div><h3>FINANCIAL DAMAGE MODE</h3>{["Find juttis","Spot bandhani","Buy something unnecessary","Drink chai","‘Delhi mein cheaper milta.’"].map(x=><button className={market.includes(x)?"task done":"task"} key={x} onClick={()=>{if(!market.includes(x)){const next=[...market,x];setMarket(next);setScore(s=>({...s,chaos:s.chaos+5}));if(next.length===5)award("market",{xp:100},"MARKET QUEST COMPLETE.")}}}><span>{market.includes(x)?<Check size={14}/>:null}</span>{x}</button>)}<div className="rewards"><RewardPill>+5 CHAOS EACH</RewardPill><RewardPill>+100 XP</RewardPill></div></motion.article>
      </div>

      <motion.article className="dinner" {...fade}><div><div className="quest-no">DINNER EXPERIENCE</div><h3>WHERE THE NIGHT<br/>GETS INTERESTING</h3><p>Pick the mood. We’ll set the scene; you handle the reservation.</p></div><div className="mood-panel"><div className="chips">{["AESTHETIC","ROOFTOP","LIVE MUSIC","RAJASTHANI","CHILL"].map(x=><button key={x} className={dinner===x?"active":""} onClick={()=>setDinner(x)}>{x}</button>)}</div><AnimatePresence mode="wait"><motion.div key={dinner} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} className="dinner-result"><small>TONIGHT’S VIBE</small><b>{dinner} + JAIPUR LIGHTS</b><span>Warm air. Maroon sky. One table that stays too long.</span></motion.div></AnimatePresence><p className="micro-note">Reserve your selected venue separately after checking current timings and availability.</p></div></motion.article>
    </section>

    <section className="wrapped-mini"><div className="wrapped-number">87%</div><motion.div {...fade}><span>SATURDAY WRAPPED</span><h2>WE CAME.<br/>WE SAW.<br/>WE ATE.</h2><div className="stat-row"><div><b>4</b><small>PLACES CONQUERED</small></div><div><b>6+</b><small>KACHORIS DESTROYED</small></div><div><b>347</b><small>PHOTOS TAKEN</small></div><div><b>CLASSIFIED</b><small>MINOR ARGUMENTS</small></div></div><button className="light-btn" onClick={()=>document.querySelector("#day2")?.scrollIntoView({behavior:"smooth"})}>SURVIVE SUNDAY <ArrowDown/></button></motion.div></section>

    <section className="day-header day-two" id="day2"><div className="day-big">02</div><motion.div {...fade}><div className="eyebrow light"><span>SUNDAY · 09 AUG</span><i/></div><h2>FORTS.<br/>FOOD.<br/><em>BAD DECISIONS.</em></h2><p>The only full day. We go big.</p><div className="difficulty"><span>DIFFICULTY · LEGENDARY</span><span>FULL SQUAD REQUIRED</span></div></motion.div></section>

    <section className="quest-section sand-section">
      <motion.article className="fort-quest" {...fade}><div className="fort-copy"><div className="quest-no">QUEST 06 · EARLY MORNING</div><h3>CONQUER<br/>AMBER</h3><p>Four checkpoints between the squad and eternal bragging rights.</p>{["REACH GANESH POL","FIND SHEESH MAHAL","CAPTURE MAOTA LAKE","FULL SQUAD PHOTO"].map(x=><button key={x} onClick={()=>toggle(x,amber,setAmber,4,"amber",{xp:150},"BADGE UNLOCKED · FORT RAIDERS")} className={amber.includes(x)?"fort-task done":"fort-task"}><span>{amber.includes(x)?<Check/>:amber.length+1}</span>{x}</button>)}<div className="fort-meter"><i style={{height:`${amber.length/4*100}%`}}/></div>{completed.includes("amber")&&<div className="badge-unlock">🏰 FORT RAIDERS · +150 XP</div>}</div><div className="fort-art"><div className="sun-disc"/><div className="fort-wall">{Array.from({length:7}).map((_,i)=><i key={i}/>)}</div><span>AMBER FORT<br/>26.9855° N</span></div></motion.article>

      <div className="quest-split"><motion.article className="quest-card photo-small" {...fade}><div className="quest-no">QUEST 07 · PANNA MEENA KA KUND</div><div className="step-art">⌁⌁⌁<br/>⌁⌁⌁<br/>⌁⌁⌁</div><h3>SYMMETRY OBSESSION</h3><p>Recreate the same mathematically unnecessary pose three times.</p><div className="badge-progress">📸 FRAME HUNTER <b>2 / 3</b></div><ActionButton done={completed.includes("panna")} onClick={()=>award("panna",{memories:50},"FRAME HUNTER · 3 / 3")}>PERFECT SHOT</ActionButton></motion.article>
      <motion.article className="rain-event" {...fade}><div className="rain-cloud">☁️<span>······</span></div><small>⚠ RANDOM EVENT</small><h3>JAIPUR MONSOON<br/>HAS ENTERED THE CHAT.</h3><div className="rain-actions"><button onClick={()=>{setRainPlan("continue");award("rain",{chaos:10},"BRAVE. POSSIBLY STUPID.")}}>CONTINUE THE QUEST</button><button onClick={()=>setRainPlan("rain")}>ACTIVATE RAIN PLAN</button></div><AnimatePresence mode="wait">{rainPlan&&<motion.div key={rainPlan} initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}}>{rainPlan==="continue"?<p>Brave. Possibly stupid. <b>+10 CHAOS</b></p>:<div className="alternatives"><span>CITY PALACE MUSEUM</span><span>ALBERT HALL MODE</span><span>LONG LUNCH MODE</span><span>CAFÉ + CARD GAME</span></div>}</motion.div>}</AnimatePresence></motion.article></div>

      <motion.article className="boss" {...fade}><div className="boss-label">⚠ BOSS LEVEL</div><div className="boss-heading"><div><small>LUNCH BOSS BATTLE</small><h3>THE RAJASTHANI<br/>THALI BOSS BATTLE</h3></div><div className="boss-face">👑<span>THE ROYAL THALI</span></div></div><div className="hp"><span>BOSS HP</span><i><b style={{width:`${100-thali.length*20}%`}}/></i><strong>{100-thali.length*20}%</strong></div><div className="thali-chips">{["DAL BAATI CHURMA","GATTE KI SABZI","KER SANGRI","RAJASTHANI KADHI","BAJRA ROTI"].map(x=><button key={x} className={thali.includes(x)?"hit":""} onClick={()=>toggle(x,thali,setThali,5,"thali",{xp:200,chaos:50},"BOSS DEFEATED · THALI DESTROYERS")}>{thali.includes(x)?"✓ ":""}{x}</button>)}</div>{completed.includes("thali")&&<motion.div className="boss-defeated" initial={{scale:1.5,opacity:0}} animate={{scale:1,opacity:1}}>BOSS DEFEATED<br/><span>👑 THALI DESTROYERS · +200 XP · +50 CHAOS</span></motion.div>}</motion.article>

      <motion.article className="sunset-quest" {...fade}><div className="sunset-orb"/><div className="sunset-copy"><div className="quest-no">QUEST 08 · NAHARGARH SUNSET</div><h3>CHASE<br/>THE SUN</h3><p>Get the entire squad to the viewpoint before sunset.</p><div className="countdown"><Clock3/> SUNSET IN <b>01:42:19</b></div><div className="player-route">{names.map((_,i)=><motion.span key={i} animate={completed.includes("sunset")?{left:`${86+i%2}%`}:{left:`${8+i*9}%`}} transition={{type:"spring",stiffness:80,damping:14,delay:i*.08}}>{i+1}</motion.span>)}<i/></div><ActionButton done={completed.includes("sunset")} onClick={()=>award("sunset",{xp:100,memories:75},"SUNSET SECURED · BADGE UNLOCKED")}>WE MADE IT</ActionButton></div></motion.article>
    </section>

    <section className="last-night"><div className="polaroids"><motion.div animate={reduceMotion?{}:{rotate:[-7,-4,-7]}}>ONE LAST<br/>NIGHT.</motion.div><motion.div animate={reduceMotion?{}:{rotate:[8,5,8]}}>JAIPUR<br/>09·08</motion.div></div><motion.div className="last-copy" {...fade}><small>FINAL JAIPUR NIGHT</small><h2>TOMORROW MORNING,<br/><em>JAIPUR BECOMES<br/>A CAMERA ROLL.</em></h2><p>Three tiny friend missions. One hundred heart points. Phones down.</p>{["Take one photo without posing.","Order something neither person has tried.","Put both phones away for 20 minutes."].map((x,i)=><button key={x} className={duoMissions.includes(i)?"heart-mission done":"heart-mission"} onClick={()=>{if(!duoMissions.includes(i)){const next=[...duoMissions,i];setDuoMissions(next);if(next.length===3)award("duos",{hearts:100},"+100 HEARTS · MOMENT SAVED")}}}><span>FRIEND DUO 0{i+1}</span><b>{x}</b>{duoMissions.includes(i)?<Heart fill="currentColor"/>:<Heart/>}</button>)}</motion.div></section>

    <section className="day-three"><div className="alarms"><span>ALARM 01 <b>SNOOZED</b></span><span>ALARM 02 <b>IGNORED</b></span><motion.span animate={reduceMotion?{}:{x:[0,-5,5,-3,3,0]}} transition={{repeat:Infinity,repeatDelay:2}}>ALARM 03 <b>GROUP PANIC</b></motion.span></div><motion.div {...fade}><small>MONDAY · 10 AUG · 04:30 AM</small><h2>THE 5 AM<br/><em>REALITY CHECK.</em></h2></motion.div></section>

    <section className="escape-section">
      <SectionTitle eyebrow="FINAL QUEST" title="ESCAPE JAIPUR" copy="Reach the station. Bring every person, every bag, and ideally every charger." />
      <div className="escape-grid"><div>{["6 TRAVELERS","ALL LUGGAGE","HOTEL CHECKED OUT","TRAIN TICKETS","SOMEONE BOUGHT WATER","NOBODY LEFT A CHARGER"].map(x=><button key={x} className={escape.includes(x)?"escape-task done":"escape-task"} onClick={()=>{if(!escape.includes(x)){const next=[...escape,x];setEscape(next);if(next.length===6)award("escape",{xp:100},"ESCAPE ROUTE CLEAR.")}}}><span>{escape.includes(x)?<Check/>:null}</span>{x}</button>)}<ActionButton disabled={escape.length<6} done={completed.includes("boarded")} onClick={()=>{award("boarded",{memories:50},"ADVENTURE COMPLETE");document.querySelector("#victory")?.scrollIntoView({behavior:"smooth"})}}>BOARD THE TRAIN</ActionButton></div><TicketCard returnTrip stamped={completed.includes("boarded")} /></div>
      <p className="disclaimer">Monday morning escape before reality catches up. Verify live railway timings and seat availability before booking.</p>
    </section>

    <section className="victory" id="victory"><div className="victory-lines">48 HOURS AGO<br/><span>WE WERE SIX PEOPLE ON A TRAIN.</span></div><motion.div {...fade}><small>NOW WE HAVE…</small><div className="victory-stats"><span><b>2</b>NIGHTS</span><span><b>6</b>PLAYERS</span><span><b>6</b>FRIENDS</span><span><b>10+</b>QUESTS</span></div><h2>JAIPUR<br/><em>QUEST COMPLETE.</em></h2><div className="rank"><Trophy/> LEVEL 06 · WEEKEND LEGENDS</div><div className="badges">{badges.map(([icon,label,unlocked])=><div key={String(label)} className={unlocked?"unlocked":""}><span>{icon}</span><b>{label}</b><small>{unlocked?"UNLOCKED":"LOCKED"}</small></div>)}</div><div className="final-actions"><button onClick={replay}><RotateCcw/>REPLAY THE CHAOS</button><button onClick={share}><Share2/>SHARE SQUAD SCORE</button><button className="pink" onClick={()=>{setWrapped(true);setSlide(0)}}><Star/>VIEW TRIP WRAPPED</button></div></motion.div></section>

    <footer><div><b>PINK CITY ESCAPE</b><span>6 PLAYERS · 6 FRIENDS · 48 HOURS</span></div><a href="#top">BACK TO DELHI ↑</a><small>Made for the Pink City Chaos Club · August 2026</small></footer>

    <div className="hud"><div className="hud-progress" style={{width:`${progress}%`}}/><span><Star/> <b>{score.xp}</b><small>XP</small></span><span><Heart/> <b>{score.hearts}</b><small>HEARTS</small></span><span><Flame/> <b>{score.chaos}</b><small>CHAOS</small></span><span><Sparkles/> <b>{score.memories}</b><small>MEMORIES</small></span></div>

    <AnimatePresence>{wrapped&&<motion.div className="wrapped-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button className="close" onClick={()=>setWrapped(false)} aria-label="Close trip wrapped"><X/></button><AnimatePresence mode="wait"><motion.div key={slide} className={`wrap-slide slide-${slide}`} initial={{x:80,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-80,opacity:0}} transition={{type:"spring",damping:22}}><small>{wrappedSlides[slide].kicker}</small><h2>{wrappedSlides[slide].title.split("\n").map((x,i)=><span key={i}>{x}</span>)}</h2>{wrappedSlides[slide].stat&&<b>{wrappedSlides[slide].stat}</b>}<p>{wrappedSlides[slide].note}</p></motion.div></AnimatePresence><div className="wrap-nav"><button onClick={()=>setSlide(Math.max(0,slide-1))} disabled={slide===0}><ChevronLeft/></button><div>{wrappedSlides.map((_,i)=><i key={i} className={i===slide?"active":""}/>)}</div><button onClick={()=>slide===wrappedSlides.length-1?setWrapped(false):setSlide(slide+1)}>{slide===wrappedSlides.length-1?<Check/>:<ChevronRight/>}</button></div></motion.div>}</AnimatePresence>
  </main>;
}
