import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, ArrowUpRight, Bell, BookOpen, BrainCircuit, CheckCircle2, ChevronRight, CircleHelp,
  Clock3, Code2, Cpu, Database, Filter, GitBranch, History, LayoutDashboard, Map, Menu, Network,
  Play, Search, Settings2, SlidersHorizontal, Sparkles, Target, TreePine, Users, X, Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type View = 'Overview' | 'AI Search' | 'DSA Lab' | 'Students' | 'Courses' | 'Scheduler' | 'Campus Map'

const nav: { label: View; icon: LucideIcon; badge?: string }[] = [
  { label: 'Overview', icon: LayoutDashboard }, { label: 'AI Search', icon: Search, badge: 'CORE' }, { label: 'DSA Lab', icon: Code2, badge: 'NEW' },
  { label: 'Students', icon: Users }, { label: 'Courses', icon: BookOpen },
  { label: 'Scheduler', icon: Network }, { label: 'Campus Map', icon: Map }
]

const modules = [
  { title: 'Graph Algorithms', desc: 'Shortest paths & campus routing', progress: 82, color: 'cyan', icon: GitBranch },
  { title: 'Tree Structures', desc: 'AVL, BST & Red-Black trees', progress: 64, color: 'violet', icon: Database },
  { title: 'Hash Tables', desc: 'Collision handling laboratory', progress: 48, color: 'amber', icon: Zap }
]

const bars = [44, 64, 53, 78, 70, 88, 76, 96, 84, 91, 87, 100]

function StatCard({ label, value, delta, icon: Icon, tone }: { label: string; value: string; delta: string; icon: LucideIcon; tone: string }) {
  return <motion.div whileHover={{ y: -3 }} className="stat-card">
    <div className={`stat-icon ${tone}`}><Icon size={19} /></div><span className="stat-label">{label}</span>
    <div className="stat-value">{value}</div><div className="stat-foot"><span className="trend">↗ {delta}</span><span>vs last month</span></div>
  </motion.div>
}

function GraphPreview() {
  const points = [{ x: 60, y: 136, label: 'A' }, { x: 150, y: 76, label: 'B' }, { x: 242, y: 138, label: 'C' }, { x: 334, y: 60, label: 'D' }, { x: 408, y: 132, label: 'E' }]
  return <div className="graph-wrap"><svg viewBox="0 0 470 190" role="img" aria-label="Campus graph preview">
    <defs><linearGradient id="edge" x1="0" x2="1"><stop stopColor="#25d9ff" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
    {[[0,1],[1,2],[1,3],[2,3],[3,4]].map(([a,b]) => <line key={`${a}-${b}`} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y} stroke="url(#edge)" strokeWidth="2" strokeDasharray="5 5" opacity=".8" />)}
    {points.map((p, i) => <g key={p.label}><circle cx={p.x} cy={p.y} r="19" fill="#101e34" stroke={i === 3 ? '#a78bfa' : '#25d9ff'} strokeWidth="2" /><circle cx={p.x} cy={p.y} r="25" fill="none" stroke={i === 3 ? '#a78bfa' : '#25d9ff'} opacity=".14" /><text x={p.x} y={p.y + 5} textAnchor="middle" fill="#eaf5ff" fontSize="13" fontWeight="700">{p.label}</text></g>)}
  </svg><div className="graph-caption"><span><i className="dot cyan-dot" />Campus nodes</span><span><i className="dot purple-dot" />Dijkstra route</span><strong>5 nodes · 6 edges</strong></div></div>
}

function Lab({ onBack }: { onBack: () => void }) {
  const [running, setRunning] = useState(false); const [algo, setAlgo] = useState('Dijkstra')
  const [nodes, setNodes] = useState([12, 7, 19, 3, 9, 15, 24])
  const active = running ? 3 : -1
  return <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="lab-view">
    <div className="page-heading"><div><button className="back-btn" onClick={onBack}>← Overview</button><h1>DSA Visualization Lab</h1><p>Trace every operation. Understand the complexity.</p></div><div className="live-pill"><span />Engine online</div></div>
    <div className="lab-grid"><div className="panel visual-panel"><div className="panel-head"><div><span className="eyebrow">LIVE PLAYGROUND</span><h2>{algo} on Campus Graph</h2></div><button className="primary-btn" onClick={() => setRunning(!running)}><Play size={15} fill="currentColor" /> {running ? 'Pause trace' : 'Run algorithm'}</button></div><GraphPreview /><div className="trace"><span className="trace-title">Operation trace</span><span className="trace-step done">01 Initialize graph</span><span className={`trace-step ${running ? 'active' : ''}`}>02 Visit node D</span><span className="trace-step">03 Relax neighbors</span><span className="trace-step">04 Finalize route</span></div></div>
      <div className="panel controls"><span className="eyebrow">ALGORITHM CONFIG</span><h2>Choose a structure</h2><label>Algorithm<select value={algo} onChange={e => setAlgo(e.target.value)}><option>Dijkstra</option><option>Breadth First Search</option><option>Depth First Search</option><option>AVL Insert</option></select></label><label>Input data<div className="input-row">{nodes.map((n, i) => <input key={i} value={n} onChange={e => setNodes(nodes.map((x, j) => j === i ? Number(e.target.value) : x))} />)}</div></label><div className="complexity"><div><span>Time complexity</span><strong>O((V + E) log V)</strong></div><div><span>Space complexity</span><strong>O(V)</strong></div></div><button className="outline-btn">View implementation <ChevronRight size={15} /></button></div></div>
  </motion.div>
}

type SearchRecord = { id: string; title: string; type: string; score: number; tags: string[]; description: string; complexity: string; url?: string; source?: string }
const searchRecords: SearchRecord[] = [
  { id: 'DS-204', title: 'Data Structures & Algorithms', type: 'Course', score: 98, tags: ['AVL Tree', 'Graph', 'Hashing'], description: 'Advanced structures, asymptotic analysis and implementation patterns for intelligent systems.', complexity: 'O(log n)' },
  { id: 'LAB-17', title: 'Dijkstra Campus Navigator', type: 'Project', score: 94, tags: ['Dijkstra', 'Priority Queue'], description: 'Weighted graph model of campus buildings with shortest-path route reconstruction.', complexity: 'O((V+E) log V)' },
  { id: 'STU-081', title: 'Ayesha Khan', type: 'Student', score: 91, tags: ['AI', '3rd Semester'], description: 'Strong graph algorithms profile with consistent performance in algorithm labs.', complexity: 'Indexed search' },
  { id: 'DOC-42', title: 'Graph Coloring Scheduler', type: 'Research note', score: 87, tags: ['BFS', 'Backtracking'], description: 'Conflict-free examination scheduling using a constraint graph and coloring heuristic.', complexity: 'O(V + E)' },
  { id: 'AI-101', title: 'AI Study Assistant', type: 'Tool', score: 89, tags: ['AI', 'Students', 'Personalized'], description: 'A semantic assistant that helps students discover courses, notes, projects and learning paths.', complexity: 'Hybrid ranker' },
  { id: 'ML-302', title: 'Machine Learning Fundamentals', type: 'Course', score: 86, tags: ['AI', 'Python', 'Students'], description: 'Core machine learning concepts, model evaluation and practical AI applications for students.', complexity: 'Recommendation index' }
]

const searchSynonyms: Record<string, string[]> = {
  ai: ['artificial', 'intelligence', 'machine', 'learning'],
  student: ['students', 'learner', 'learners', 'study'],
  algorithm: ['algorithms', 'dsa', 'data', 'structure'],
  graph: ['bfs', 'dfs', 'dijkstra', 'network', 'route'],
  course: ['class', 'subject', 'module'],
  search: ['find', 'query', 'retrieval', 'ranker']
}

function rankedSearch(query: string) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  if (!terms.length) return searchRecords
  return searchRecords.map(record => {
    const searchable = `${record.title} ${record.type} ${record.tags.join(' ')} ${record.description}`.toLowerCase()
    let points = 0
    terms.forEach(term => {
      if (searchable.includes(term)) points += 4
      for (const synonym of searchSynonyms[term] ?? []) if (searchable.includes(synonym)) points += 1
    })
    if (searchable.includes(query.toLowerCase())) points += 5
    return { ...record, score: Math.min(99, record.score + points), points }
  }).filter(record => record.points > 0).sort((a, b) => b.points - a.points || b.score - a.score)
}

function SearchLab({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('graph algorithm')
  const [algorithm, setAlgorithm] = useState('Hybrid AI Ranker')
  const [searched, setSearched] = useState(true)
  const [webResults, setWebResults] = useState<SearchRecord[]>([])
  const [liveError, setLiveError] = useState('')
  const filtered = rankedSearch(query)
  const results = webResults.length ? webResults : filtered
  const runSearch = async () => {
    const cleanQuery = query.trim()
    if (!cleanQuery) return
    setSearched(true)
    setLiveError('')
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(cleanQuery)}`)
      const payload = await response.json()
      if (!response.ok || !Array.isArray(payload.items)) {
        setWebResults([])
        if (payload.error) setLiveError(payload.error)
        return
      }
      setWebResults(payload.items.map((item: { link: string; title: string; snippet?: string; displayLink?: string }, index: number) => ({
        id: `web-${index}-${item.link}`,
        title: item.title,
        type: 'Web result',
        score: Math.max(82, 99 - index * 3),
        tags: ['Live web', item.displayLink ?? 'Source'],
        description: item.snippet ?? 'Open this result to read the complete source.',
        complexity: 'Live retrieval',
        url: item.link,
        source: item.displayLink
      })))
    } catch {
      setWebResults([])
      setLiveError('Live search is not configured yet. Showing the indexed university results.')
    }
  }
  return <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="search-view">
    <div className="page-heading"><div><button className="back-btn" onClick={onBack}>← Overview</button><h1>AI-Powered Search Engine</h1><p>Search the university knowledge graph with explainable DSA.</p></div><div className="live-pill"><span />Index synchronized</div></div>
    <div className="search-hero panel"><div className="search-hero-copy"><div className="ai-orb"><Cpu size={22} /></div><div><span className="eyebrow">ALGOSEARCH · INTELLIGENT RETRIEVAL</span><h2>Find the signal inside your campus data.</h2><p>Hybrid ranking combines live web retrieval with Trie prefix indexing, Hash Table lookup and explainable relevance scoring.</p></div></div><div className="big-search"><Search size={18} /><input value={query} onChange={event => { setQuery(event.target.value); setSearched(false); setWebResults([]) }} onKeyDown={event => event.key === 'Enter' && runSearch()} placeholder="Search anything on the web or campus..." /><button onClick={runSearch}>Run search</button></div><div className="quick-searches"><span>Try a concept:</span><button onClick={() => { setQuery('AVL tree'); setSearched(true); setWebResults([]) }}>AVL tree</button><button onClick={() => { setQuery('Dijkstra'); setSearched(true); setWebResults([]) }}>Dijkstra</button><button onClick={() => { setQuery('student AI'); setSearched(true); setWebResults([]) }}>student AI</button></div></div>
    <div className="search-layout"><div className="results-column"><div className="results-head"><div><span className="eyebrow">{webResults.length ? 'LIVE WEB RESULTS' : 'RANKED RESULTS'}</span><h2>{searched ? `${results.length} matches found` : 'Press Enter to search'}</h2></div><span className="latency"><Zap size={13} /> {webResults.length ? 'Live' : '8.4 ms'}</span></div>{liveError && <div className="search-notice"><CircleHelp size={14} />{liveError}</div>}{searched && results.map((record, index) => <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} className="result-card" key={record.id}><div className={`result-number ${index === 0 ? 'top' : ''}`}>{String(index + 1).padStart(2, '0')}</div><div className="result-main"><div className="result-title"><strong>{record.url ? <a href={record.url} target="_blank" rel="noreferrer">{record.title}</a> : record.title}</strong><span>{record.type}</span></div>{record.source && <a className="result-source" href={record.url} target="_blank" rel="noreferrer">{record.source}</a>}<p>{record.description}</p><div className="result-tags">{record.tags.map(tag => <em key={tag}>{tag}</em>)}<small><TreePine size={12} /> {record.complexity}</small></div></div><div className="result-score"><strong>{record.score}%</strong><span>relevance</span></div></motion.div>)}{searched && results.length === 0 && <div className="empty-state"><Search size={26} /><strong>No matching records</strong><span>Try another concept or use a broader query.</span></div>}</div><div className="search-sidebar"><div className="panel"><div className="panel-head"><div><span className="eyebrow">SEARCH PIPELINE</span><h2>Explainability</h2></div><SlidersHorizontal size={16} className="muted-icon" /></div><div className="pipeline"><div className="pipe done"><CheckCircle2 size={15} /><div><strong>Trie prefix scan</strong><span>1,286 indexed tokens</span></div></div><div className="pipe done"><CheckCircle2 size={15} /><div><strong>Hash table retrieval</strong><span>O(1) average lookup</span></div></div><div className="pipe active"><Activity size={15} /><div><strong>AI relevance ranker</strong><span>Semantic score + graph context</span></div></div><div className="pipe"><History size={15} /><div><strong>History & preferences</strong><span>Personalization enabled</span></div></div></div></div><div className="panel controls"><span className="eyebrow">ENGINE SETTINGS</span><h2>Search strategy</h2><label>Ranking algorithm<select value={algorithm} onChange={event => setAlgorithm(event.target.value)}><option>Hybrid AI Ranker</option><option>Binary Search + TF-IDF</option><option>BFS Knowledge Expansion</option><option>Hash Table Exact Match</option></select></label><div className="filter-row"><Filter size={14} /> 4 data sources <span>·</span> 12,480 records</div></div></div></div>
  </motion.div>
}

function App() {
  const [view, setView] = useState<View>('AI Search'); const [mobileOpen, setMobileOpen] = useState(false)
  const date = useMemo(() => new Intl.DateTimeFormat('en', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date()), [])
  if (view === 'DSA Lab') return <div className="app-shell"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} /><Lab onBack={() => setView('Overview')} /></main></div>
  if (view === 'AI Search') return <div className="app-shell search-mode"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} /><SearchLab onBack={() => setView('Overview')} /></main></div>
  return <div className="app-shell"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} /><AnimatePresence mode="wait"><motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content"><div className="page-heading"><div><span className="eyebrow">THURSDAY · 24 DECEMBER 2026</span><h1>Good afternoon, Muqaddas <span>✦</span></h1><p>Here’s what’s happening across your intelligent campus.</p></div><button className="primary-btn" onClick={() => setView('DSA Lab')}><BrainCircuit size={16} /> Open DSA Lab</button></div>
    <div className="stats-grid"><StatCard label="Active students" value="2,481" delta="12.4%" icon={Users} tone="blue" /><StatCard label="Courses tracked" value="86" delta="8.2%" icon={BookOpen} tone="purple" /><StatCard label="Avg. performance" value="84.6%" delta="4.8%" icon={Target} tone="green" /><StatCard label="Algorithms run" value="1,204" delta="23.1%" icon={Activity} tone="orange" /></div>
    <div className="overview-grid"><div className="panel progress-panel"><div className="panel-head"><div><span className="eyebrow">LEARNING VELOCITY</span><h2>Algorithm practice</h2></div><button className="icon-btn"><Settings2 size={17} /></button></div><div className="chart"><div className="y-axis"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-body"><div className="grid-lines" />{bars.map((height, i) => <div className="bar-col" key={i}><motion.div initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ delay: i * .04 }} className={`bar ${i > 8 ? 'current' : ''}`} /><span>{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span></div>)}</div></div><div className="chart-note"><span><i className="dot purple-dot" />Operations completed</span><strong>+18.6% <small>this month</small></strong></div></div>
      <div className="panel score-panel"><div className="panel-head"><div><span className="eyebrow">ACADEMIC SIGNAL</span><h2>Performance score</h2></div><span className="badge success">+4.8%</span></div><div className="score-ring"><div><strong>84.6</strong><span>/ 100</span></div></div><p>Excellent consistency across your core DSA modules.</p><button className="text-btn">View analytics <ArrowUpRight size={15} /></button></div></div>
    <div className="lower-grid"><div><div className="section-title"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>Your active modules</h2></div><button className="text-btn" onClick={() => setView('DSA Lab')}>View all <ArrowUpRight size={15} /></button></div><div className="module-list">{modules.map((m, i) => <motion.div whileHover={{ x: 3 }} className="module" key={m.title}><div className={`module-icon ${m.color}`}><m.icon size={20} /></div><div className="module-info"><div className="module-title"><strong>{m.title}</strong><span>{m.progress}%</span></div><p>{m.desc}</p><div className="progress-track"><div className={`progress-fill ${m.color}`} style={{ width: `${m.progress}%` }} /></div></div><ChevronRight size={17} className="muted-icon" /></motion.div>)}</div></div><div className="panel schedule"><div className="panel-head"><div><span className="eyebrow">UP NEXT</span><h2>Today's schedule</h2></div><Clock3 size={18} className="muted-icon" /></div><div className="schedule-item"><div className="time">10:00<br /><small>AM</small></div><div><strong>Data Structures Lab</strong><p>Room CS-204 · Live session</p></div><span className="schedule-dot blue" /></div><div className="schedule-item"><div className="time">01:30<br /><small>PM</small></div><div><strong>AI Recommendation Systems</strong><p>Room AI-101 · Dr. Hassan</p></div><span className="schedule-dot purple" /></div><div className="schedule-item"><div className="time">03:45<br /><small>PM</small></div><div><strong>Algorithm Review</strong><p>Library · Focus block</p></div><span className="schedule-dot amber" /></div></div></div>
  </motion.div></AnimatePresence></main></div>
}

function Sidebar({ view, setView, mobileOpen, setMobileOpen }: { view: View; setView: (v: View) => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void }) { return <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}><div className="brand"><div className="brand-mark"><Sparkles size={19} /></div><div>Algo<span>Verse</span><small>INTELLIGENT CAMPUS OS</small></div><button className="close-menu" onClick={() => setMobileOpen(false)}><X size={18} /></button></div><div className="profile"><div className="avatar">MY</div><div><strong>Muqaddas Yamin</strong><span>BS Artificial Intelligence</span></div><ChevronRight size={15} className="muted-icon" /></div><div className="nav-label">WORKSPACE</div><nav>{nav.map(item => <button className={view === item.label ? 'nav-item active' : 'nav-item'} key={item.label} onClick={() => { setView(item.label); setMobileOpen(false) }}><item.icon size={18} /><span>{item.label}</span>{item.badge && <em>{item.badge}</em>}</button>)}</nav><div className="nav-label">SYSTEM</div><nav><button className="nav-item"><Settings2 size={18} /><span>Settings</span></button><button className="nav-item"><CircleHelp size={18} /><span>Help center</span></button></nav><div className="side-footer"><div className="engine-status"><span />DSA engine online</div><p>v0.1.0 · Semester build</p></div></aside> }
function Topbar({ date }: { date: string }) { return <header className="topbar"><button className="menu-btn" onClick={() => document.querySelector('.sidebar')?.classList.toggle('open')}><Menu size={20} /></button><div className="crumb"><span>Workspace</span><ChevronRight size={14} /><strong>Overview</strong></div><div className="top-actions"><div className="search"><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></div><button className="top-icon"><Bell size={18} /><i /></button><div className="date"><Clock3 size={15} />{date}</div></div></header> }

export default App
