import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, ArrowUpRight, Bell, BookOpen, BrainCircuit, CheckCircle2, ChevronRight, CircleHelp,
  Clock3, Code2, Cpu, Database, Filter, GitBranch, History, LayoutDashboard, Map, Menu, Network,
  Play, Search, Settings2, SlidersHorizontal, Sparkles, Target, TreePine, Users, X, Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { FunctionalView } from './FunctionalViews'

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

type LabCategory = 'Structures' | 'Sorting' | 'Searching' | 'Graphs'
type LabSpec = { name: string; category: LabCategory; time: string; space: string; explanation: string }

const labSpecs: LabSpec[] = [
  { name: 'Array', category: 'Structures', time: 'O(1) access', space: 'O(n)', explanation: 'Contiguous memory gives constant-time indexing.' },
  { name: 'Singly Linked List', category: 'Structures', time: 'O(n) search', space: 'O(n)', explanation: 'Each node stores data and a next pointer; traversal follows links from the head.' },
  { name: 'Doubly Linked List', category: 'Structures', time: 'O(n) search', space: 'O(n)', explanation: 'Every node has next and previous links, so traversal works in both directions.' },
  { name: 'Stack', category: 'Structures', time: 'O(1) push/pop', space: 'O(n)', explanation: 'LIFO structure: the last value pushed is the first value removed.' },
  { name: 'Queue', category: 'Structures', time: 'O(1) enqueue/dequeue', space: 'O(n)', explanation: 'FIFO structure: values leave in the same order in which they entered.' },
  { name: 'Circular Queue', category: 'Structures', time: 'O(1) operations', space: 'O(n)', explanation: 'The rear wraps around to reuse empty array slots.' },
  { name: 'Circular Linked List', category: 'Structures', time: 'O(n) search', space: 'O(n)', explanation: 'The last node points back to the head, creating a continuous cycle.' },
  { name: 'Priority Queue', category: 'Structures', time: 'O(log n) insert', space: 'O(n)', explanation: 'Each removal returns the highest-priority item, normally implemented with a heap.' },
  { name: 'Min Heap', category: 'Structures', time: 'O(log n) insert', space: 'O(n)', explanation: 'The smallest value stays at the root while heapify maintains priority order.' },
  { name: 'Max Heap', category: 'Structures', time: 'O(log n) insert', space: 'O(n)', explanation: 'The largest value stays at the root while heapify maintains priority order.' },
  { name: 'Hash Table', category: 'Structures', time: 'O(1) average lookup', space: 'O(n)', explanation: 'A hash function maps keys to buckets and collision handling preserves access.' },
  { name: 'BST', category: 'Structures', time: 'O(log n) average', space: 'O(n)', explanation: 'Smaller values go left and larger values go right.' },
  { name: 'AVL Tree', category: 'Structures', time: 'O(log n)', space: 'O(n)', explanation: 'A self-balancing BST uses rotations to keep its height balanced.' },
  { name: 'Red-Black Tree', category: 'Structures', time: 'O(log n)', space: 'O(n)', explanation: 'Color rules and rotations keep every root-to-leaf path approximately balanced.' },
  { name: 'B-Tree', category: 'Structures', time: 'O(log n)', space: 'O(n)', explanation: 'A multi-way balanced search tree optimized for storage systems and databases.' },
  { name: 'Trie', category: 'Structures', time: 'O(L) prefix search', space: 'O(AL)', explanation: 'Characters form a prefix tree for fast autocomplete and dictionary lookup.' },
  { name: 'Segment Tree', category: 'Structures', time: 'O(log n) query', space: 'O(n)', explanation: 'Intervals are stored hierarchically for fast range queries and updates.' },
  { name: 'Fenwick Tree', category: 'Structures', time: 'O(log n) query', space: 'O(n)', explanation: 'Binary indexed tree supports prefix sums and point updates compactly.' },
  { name: 'Disjoint Set Union', category: 'Structures', time: 'O(α(n)) amortized', space: 'O(n)', explanation: 'Union by rank and path compression make component operations nearly constant.' },
  { name: 'Bubble Sort', category: 'Sorting', time: 'O(n²)', space: 'O(1)', explanation: 'Adjacent values are compared and swapped until larger values bubble right.' },
  { name: 'Insertion Sort', category: 'Sorting', time: 'O(n²)', space: 'O(1)', explanation: 'Each value is inserted into the correct position in the sorted prefix.' },
  { name: 'Selection Sort', category: 'Sorting', time: 'O(n²)', space: 'O(1)', explanation: 'The minimum remaining value is selected and placed at the next position.' },
  { name: 'Merge Sort', category: 'Sorting', time: 'O(n log n)', space: 'O(n)', explanation: 'Divide into halves, sort recursively, then merge sorted halves.' },
  { name: 'Quick Sort', category: 'Sorting', time: 'O(n log n) average', space: 'O(log n)', explanation: 'Partition around a pivot and recursively sort both partitions.' },
  { name: 'Linear Search', category: 'Searching', time: 'O(n)', space: 'O(1)', explanation: 'Check values from left to right until the target is found.' },
  { name: 'Binary Search', category: 'Searching', time: 'O(log n)', space: 'O(1)', explanation: 'On sorted data, discard half of the search space after every comparison.' },
  { name: 'BFS', category: 'Graphs', time: 'O(V + E)', space: 'O(V)', explanation: 'A queue explores a graph level by level.' },
  { name: 'DFS', category: 'Graphs', time: 'O(V + E)', space: 'O(V)', explanation: 'A stack explores one branch deeply before backtracking.' },
  { name: 'Dijkstra', category: 'Graphs', time: 'O((V + E) log V)', space: 'O(V)', explanation: 'Finalize the closest node and relax its weighted neighbors.' },
  { name: 'Graph Coloring', category: 'Graphs', time: 'O(k^V)', space: 'O(V)', explanation: 'Assign colors so adjacent vertices never share the same color.' }
]
const labCategories: LabCategory[] = ['Structures', 'Sorting', 'Searching', 'Graphs']
function labTrace(name: string, values: number[]) {
  const sample = values.slice(0, 8).join(', ')
  const nodes = Math.max(values.length, 1)
  if (name === 'Binary Search') return [`Sort input: ${sample}`, ...Array.from({ length: nodes }, (_, index) => `Compare search range at value ${index + 1}`), 'Return index or report not found']
  if (name === 'BFS') return ['Create queue and mark start node', ...Array.from({ length: nodes }, (_, index) => `Visit graph node ${String.fromCharCode(65 + (index % 26))}`), 'Queue empty: traversal complete']
  if (name === 'DFS') return ['Push start node on stack', ...Array.from({ length: nodes }, (_, index) => `Explore depth node ${String.fromCharCode(65 + (index % 26))}`), 'Stack empty: traversal complete']
  if (name === 'Dijkstra') return ['Initialize source = 0 and others = infinity', ...Array.from({ length: nodes }, (_, index) => `Relax shortest path node ${index + 1}`), 'All reachable nodes finalized']
  if (name.includes('Sort')) return [`Input: ${sample}`, ...Array.from({ length: nodes }, (_, index) => `Process value ${index + 1} of ${nodes}`), 'Array sorted successfully']
  return [`Create ${name.toLowerCase()} with input: ${sample}`, ...Array.from({ length: nodes }, (_, index) => `Process node or bucket ${index + 1}`), 'Operation completed successfully']
}

function labCode(name: string) {
  const code: Record<string, string> = {
    'Binary Search': 'int binarySearch(vector<int>& a, int target) {\n  int low = 0, high = a.size() - 1;\n  while (low <= high) {\n    int mid = low + (high - low) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}',
    'Dijkstra': 'void dijkstra(Graph& graph, int source) {\n  priority_queue<Node, vector<Node>, greater<Node>> pq;\n  distance[source] = 0; pq.push({0, source});\n  while (!pq.empty()) {\n    auto [cost, u] = pq.top(); pq.pop();\n    for (auto edge : graph[u]) relax(edge, cost);\n  }\n}',
    'AVL Tree': 'Node* insert(Node* root, int key) {\n  if (!root) return new Node(key);\n  if (key < root->key) root->left = insert(root->left, key);\n  else root->right = insert(root->right, key);\n  updateHeight(root);\n  return rebalance(root);\n}'
  }
  return code[name] ?? `// ${name} implementation\nfor (Node* node = head; node; node = node->next) {\n  process(node->value);\n}`
}

function AdvancedLab({ onBack }: { onBack: () => void }) {
  const [category, setCategory] = useState<LabCategory>('Structures')
  const [selected, setSelected] = useState('AVL Tree')
  const [input, setInput] = useState('12, 7, 19, 3, 9, 15, 24')
  const [topic, setTopic] = useState('')
  const [running, setRunning] = useState(false); const [step, setStep] = useState(-1)
  const [visualValues, setVisualValues] = useState([12, 7, 19, 3, 9, 15, 24])
  const spec = labSpecs.find(item => item.name === selected) ?? labSpecs[0]
  const values = input.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 16)
  const defaultValues = [12, 7, 19, 3, 9, 15, 24]
  const safeValues = visualValues
  const trace = labTrace(selected, safeValues)
  const options = labSpecs.filter(item => item.category === category)
  const topicMatches = labSpecs.filter(item => `${item.name} ${item.category} ${item.explanation}`.toLowerCase().includes(topic.toLowerCase())).slice(0, 6)
  useEffect(() => {
    setVisualValues(values.length ? values : defaultValues)
    setStep(-1)
  }, [input])
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setStep(current => {
      if (current >= trace.length - 1) { setRunning(false); return current }
      if (category === 'Sorting') setVisualValues(currentValues => {
        const nextValues = [...currentValues]
        const index = current % Math.max(1, nextValues.length - 1)
        if (nextValues[index] > nextValues[index + 1]) [nextValues[index], nextValues[index + 1]] = [nextValues[index + 1], nextValues[index]]
        return nextValues
      })
      return current + 1
    }), 750)
    return () => window.clearInterval(timer)
  }, [running, trace.length, category])
  const chooseCategory = (next: LabCategory) => { setCategory(next); setSelected(labSpecs.find(item => item.category === next)!.name); setStep(-1); setRunning(false); setVisualValues(safeValues) }
  const graph = category === 'Graphs'
  return <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="lab-view">
    <div className="page-heading"><div><button className="back-btn" onClick={onBack}>â† Overview</button><h1>DSA Visualization Lab</h1><p>Run every structure and algorithm step by step with live nodes, explanations and complexity.</p></div><div className="live-pill"><span />Interactive engine online</div></div>
    <div className="lab-topic-search"><Search size={17} /><input value={topic} onChange={event => setTopic(event.target.value)} placeholder="Search any DSA topic: AVL, BFS, heap, trie, sorting..." />{topic && <button onClick={() => setTopic('')}><X size={15} /></button>}</div>{topic && <div className="topic-results">{topicMatches.length ? topicMatches.map(item => <button key={item.name} onClick={() => { setCategory(item.category); setSelected(item.name); setTopic(''); setStep(-1); setRunning(false) }}><strong>{item.name}</strong><span>{item.category} · {item.time}</span></button>) : <span>No topic found. Try “tree”, “graph”, “heap” or “search”.</span>}</div>}
    <div className="lab-tabs">{labCategories.map(item => <button className={category === item ? 'active' : ''} key={item} onClick={() => chooseCategory(item)}>{item}<small>{labSpecs.filter(specification => specification.category === item).length} labs</small></button>)}</div>
    <div className="lab-grid advanced-lab"><div className="panel visual-panel"><div className="panel-head"><div><span className="eyebrow">LIVE PLAYGROUND Â· {step < 0 ? 'READY' : `STEP ${step + 1}/${trace.length}`}</span><h2>{selected} visualization</h2></div><button className="primary-btn" onClick={running ? () => setRunning(false) : () => { setStep(-1); setRunning(true) }}><Play size={15} fill="currentColor" /> {running ? 'Pause trace' : 'Run algorithm'}</button></div>
      <div className={`live-visual ${graph ? 'graph-visual' : ''}`}>{graph ? <svg viewBox="0 0 620 250" role="img" aria-label="Interactive graph visualization"><defs><linearGradient id="lab-edge" x1="0" x2="1"><stop stopColor="#25d9ff" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>{[[0,1],[0,2],[1,3],[2,3],[2,4],[3,5]].map(([a,b]) => <line key={`${a}-${b}`} x1={[70,205,205,340,340,475][a]} y1={[125,55,195,55,195,125][a]} x2={[70,205,205,340,340,475][b]} y2={[125,55,195,55,195,125][b]} stroke="url(#lab-edge)" strokeWidth="3" opacity=".65" />)}{['A','B','C','D','E','F'].map((label, index) => <g key={label}><circle cx={[70,205,205,340,340,475][index]} cy={[125,55,195,55,195,125][index]} r="28" fill={index === Math.max(0, step - 1) ? '#7c3aed' : '#10243d'} stroke={index === Math.max(0, step - 1) ? '#fff' : '#25d9ff'} strokeWidth="3" /><text x={[70,205,205,340,340,475][index]} y={[125,55,195,55,195,125][index] + 5} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">{label}</text></g>)}</svg> : <div className="node-visual">{safeValues.map((value, index) => <div className={`node-item ${index === Math.max(0, step - 1) ? 'active' : ''}`} key={`${value}-${index}`}><span>{value}</span><small>{selected.includes('List') ? 'next →' : selected === 'Stack' ? `top ${index === safeValues.length - 1 ? '↑' : ''}` : selected === 'Queue' ? `q${index + 1}` : `index ${index}`}</small></div>)}</div>}</div>
      <div className="visual-caption"><span><i className="dot cyan-dot" />Data nodes</span><span><i className="dot purple-dot" />Current operation</span><strong>{safeValues.length} values Â· {selected}</strong></div><div className="trace advanced-trace"><span className="trace-title">Operation trace</span>{trace.map((line, index) => <span className={`trace-step ${index < step ? 'done' : ''} ${index === step ? 'active' : ''}`} key={line}><b>{String(index + 1).padStart(2, '0')}</b>{line}</span>)}</div>
    </div><div className="panel controls"><span className="eyebrow">LAB CONFIGURATION</span><h2>Choose a concept</h2><label>Category<select value={category} onChange={event => chooseCategory(event.target.value as LabCategory)}>{labCategories.map(item => <option key={item}>{item}</option>)}</select></label><label>Structure / algorithm<select value={selected} onChange={event => { setSelected(event.target.value); setStep(-1); setRunning(false) }}>{options.map(item => <option key={item.name}>{item.name}</option>)}</select></label><label>Input values<input className="lab-input" value={input} onChange={event => setInput(event.target.value)} placeholder="12, 7, 19, 3, 9" /></label><div className="complexity"><div><span>Time complexity</span><strong>{spec.time}</strong></div><div><span>Space complexity</span><strong>{spec.space}</strong></div></div><div className="lab-explanation"><Sparkles size={16} /><p>{spec.explanation}</p></div><button className="outline-btn" onClick={() => { setStep(-1); setRunning(false) }}>Reset visualization <History size={15} /></button></div><div className="panel code-panel"><div className="panel-head"><div><span className="eyebrow">C++17 IMPLEMENTATION</span><h2>{selected} code</h2></div><Code2 size={17} className="muted-icon" /></div><pre><code>{labCode(selected)}</code></pre><div className="code-footer"><span>Manual DSA implementation</span><span>Trace-ready example</span></div></div></div>
  </motion.div>
}

type SearchRecord = { id: string; title: string; type: string; score: number; tags: string[]; description: string; complexity: string; url?: string; source?: string; publishedDate?: string }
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
  const [answer, setAnswer] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [liveError, setLiveError] = useState('')
  const filtered = rankedSearch(query)
  const results = webResults.length ? webResults : filtered
  const runSearch = async () => {
    const cleanQuery = query.trim()
    if (!cleanQuery) return
    setSearched(true)
    setLiveError('')
    setLoading(true)
    setAnswer('')
    setImages([])
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(cleanQuery)}`)
      const payload = await response.json()
      if (!response.ok || !Array.isArray(payload.items)) {
        setWebResults([])
        setLiveError(payload.error ?? 'The web search provider is temporarily unavailable.')
        return
      }
      setAnswer(typeof payload.answer === 'string' ? payload.answer : '')
      setImages(Array.isArray(payload.images) ? payload.images.filter((image: unknown): image is string => typeof image === 'string').slice(0, 6) : [])
      setWebResults(payload.items.map((item: { link: string; title: string; snippet?: string; score?: number; publishedDate?: string }, index: number) => ({
        id: `web-${index}-${item.link}`,
        title: item.title,
        type: 'Web result',
        score: Math.round((item.score ?? Math.max(.7, .98 - index * .04)) * 100),
        tags: ['Live web', (() => { try { return new URL(item.link).hostname.replace('www.', '') } catch { return 'Web source' } })()],
        description: item.snippet ?? 'Open this result to read the complete source.',
        complexity: 'Live retrieval',
        url: item.link,
        source: (() => { try { return new URL(item.link).hostname.replace('www.', '') } catch { return item.link } })(),
        publishedDate: item.publishedDate
      })))
    } catch {
      setWebResults([])
      setLiveError('Unable to reach live search right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  return <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="search-view">
    {answer && <div className="ai-answer"><span className="eyebrow">AI QUICK ANSWER</span><p>{answer}</p><small>Generated from the live sources below</small></div>}
    {images.length > 0 && <div className="image-strip">{images.map(image => <a href={image} target="_blank" rel="noreferrer" key={image}><img src={image} alt="Search result" loading="lazy" /></a>)}</div>}
    <div className="page-heading"><div><button className="back-btn" onClick={onBack}>← Overview</button><h1>AI-Powered Search Engine</h1><p>Search the university knowledge graph with explainable DSA.</p></div><div className="live-pill"><span />Index synchronized</div></div>
    <div className="search-hero panel"><div className="search-hero-copy"><div className="ai-orb"><Cpu size={22} /></div><div><span className="eyebrow">ALGOSEARCH · INTELLIGENT RETRIEVAL</span><h2>Find the signal inside your campus data.</h2><p>Hybrid ranking combines live web retrieval with Trie prefix indexing, Hash Table lookup and explainable relevance scoring.</p></div></div><div className="big-search"><Search size={18} /><input value={query} onChange={event => { setQuery(event.target.value); setSearched(false); setWebResults([]) }} onKeyDown={event => event.key === 'Enter' && runSearch()} placeholder="Search anything on the web or campus..." /><button onClick={runSearch}>Run search</button></div><div className="quick-searches"><span>Try a concept:</span><button onClick={() => { setQuery('AVL tree'); setSearched(true); setWebResults([]) }}>AVL tree</button><button onClick={() => { setQuery('Dijkstra'); setSearched(true); setWebResults([]) }}>Dijkstra</button><button onClick={() => { setQuery('student AI'); setSearched(true); setWebResults([]) }}>student AI</button></div></div>
    <div className="search-layout"><div className="results-column"><div className="results-head"><div><span className="eyebrow">{webResults.length ? 'LIVE WEB RESULTS' : 'RANKED RESULTS'}</span><h2>{searched ? `${results.length} matches found` : 'Press Enter to search'}</h2></div><span className="latency"><Zap size={13} /> {webResults.length ? 'Live' : '8.4 ms'}</span></div>{liveError && <div className="search-notice"><CircleHelp size={14} />{liveError}</div>}{searched && results.map((record, index) => <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} className="result-card" key={record.id}><div className={`result-number ${index === 0 ? 'top' : ''}`}>{String(index + 1).padStart(2, '0')}</div><div className="result-main"><div className="result-title"><strong>{record.url ? <a href={record.url} target="_blank" rel="noreferrer">{record.title}</a> : record.title}</strong><span>{record.type}</span></div>{record.source && <a className="result-source" href={record.url} target="_blank" rel="noreferrer">{record.source}</a>}<p>{record.description}</p><div className="result-tags">{record.tags.map(tag => <em key={tag}>{tag}</em>)}<small><TreePine size={12} /> {record.complexity}</small></div></div><div className="result-score"><strong>{record.score}%</strong><span>relevance</span></div></motion.div>)}{searched && results.length === 0 && <div className="empty-state"><Search size={26} /><strong>No matching records</strong><span>Try another concept or use a broader query.</span></div>}</div><div className="search-sidebar"><div className="panel"><div className="panel-head"><div><span className="eyebrow">SEARCH PIPELINE</span><h2>Explainability</h2></div><SlidersHorizontal size={16} className="muted-icon" /></div><div className="pipeline"><div className="pipe done"><CheckCircle2 size={15} /><div><strong>Trie prefix scan</strong><span>1,286 indexed tokens</span></div></div><div className="pipe done"><CheckCircle2 size={15} /><div><strong>Hash table retrieval</strong><span>O(1) average lookup</span></div></div><div className="pipe active"><Activity size={15} /><div><strong>AI relevance ranker</strong><span>Semantic score + graph context</span></div></div><div className="pipe"><History size={15} /><div><strong>History & preferences</strong><span>Personalization enabled</span></div></div></div></div><div className="panel controls"><span className="eyebrow">ENGINE SETTINGS</span><h2>Search strategy</h2><label>Ranking algorithm<select value={algorithm} onChange={event => setAlgorithm(event.target.value)}><option>Hybrid AI Ranker</option><option>Binary Search + TF-IDF</option><option>BFS Knowledge Expansion</option><option>Hash Table Exact Match</option></select></label><div className="filter-row"><Filter size={14} /> 4 data sources <span>·</span> 12,480 records</div></div></div></div>
  </motion.div>
}

function App() {
  const [view, setView] = useState<View>('AI Search'); const [mobileOpen, setMobileOpen] = useState(false)
  const date = useMemo(() => new Intl.DateTimeFormat('en', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date()), [])
  if (view === 'DSA Lab') return <div className="app-shell"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} onMenu={() => setMobileOpen(true)} /><AdvancedLab onBack={() => setView('Overview')} /></main></div>
  if (view === 'AI Search') return <div className="app-shell search-mode"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} onMenu={() => setMobileOpen(true)} /><SearchLab onBack={() => setView('Overview')} /></main></div>
  if (view === 'Students' || view === 'Courses' || view === 'Scheduler' || view === 'Campus Map') return <div className="app-shell"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} onMenu={() => setMobileOpen(true)} /><FunctionalView section={view} /></main></div>
  return <div className="app-shell"><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><main className="main"><Topbar date={date} /><AnimatePresence mode="wait"><motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content"><div className="page-heading"><div><span className="eyebrow">THURSDAY · 24 DECEMBER 2026</span><h1>Good afternoon, Muqaddas <span>✦</span></h1><p>Here’s what’s happening across your intelligent campus.</p></div><button className="primary-btn" onClick={() => setView('DSA Lab')}><BrainCircuit size={16} /> Open DSA Lab</button></div>
    <div className="stats-grid"><StatCard label="Active students" value="2,481" delta="12.4%" icon={Users} tone="blue" /><StatCard label="Courses tracked" value="86" delta="8.2%" icon={BookOpen} tone="purple" /><StatCard label="Avg. performance" value="84.6%" delta="4.8%" icon={Target} tone="green" /><StatCard label="Algorithms run" value="1,204" delta="23.1%" icon={Activity} tone="orange" /></div>
    <div className="overview-grid"><div className="panel progress-panel"><div className="panel-head"><div><span className="eyebrow">LEARNING VELOCITY</span><h2>Algorithm practice</h2></div><button className="icon-btn"><Settings2 size={17} /></button></div><div className="chart"><div className="y-axis"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-body"><div className="grid-lines" />{bars.map((height, i) => <div className="bar-col" key={i}><motion.div initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ delay: i * .04 }} className={`bar ${i > 8 ? 'current' : ''}`} /><span>{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span></div>)}</div></div><div className="chart-note"><span><i className="dot purple-dot" />Operations completed</span><strong>+18.6% <small>this month</small></strong></div></div>
      <div className="panel score-panel"><div className="panel-head"><div><span className="eyebrow">ACADEMIC SIGNAL</span><h2>Performance score</h2></div><span className="badge success">+4.8%</span></div><div className="score-ring"><div><strong>84.6</strong><span>/ 100</span></div></div><p>Excellent consistency across your core DSA modules.</p><button className="text-btn">View analytics <ArrowUpRight size={15} /></button></div></div>
    <div className="lower-grid"><div><div className="section-title"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>Your active modules</h2></div><button className="text-btn" onClick={() => setView('DSA Lab')}>View all <ArrowUpRight size={15} /></button></div><div className="module-list">{modules.map((m, i) => <motion.div whileHover={{ x: 3 }} className="module" key={m.title}><div className={`module-icon ${m.color}`}><m.icon size={20} /></div><div className="module-info"><div className="module-title"><strong>{m.title}</strong><span>{m.progress}%</span></div><p>{m.desc}</p><div className="progress-track"><div className={`progress-fill ${m.color}`} style={{ width: `${m.progress}%` }} /></div></div><ChevronRight size={17} className="muted-icon" /></motion.div>)}</div></div><div className="panel schedule"><div className="panel-head"><div><span className="eyebrow">UP NEXT</span><h2>Today's schedule</h2></div><Clock3 size={18} className="muted-icon" /></div><div className="schedule-item"><div className="time">10:00<br /><small>AM</small></div><div><strong>Data Structures Lab</strong><p>Room CS-204 · Live session</p></div><span className="schedule-dot blue" /></div><div className="schedule-item"><div className="time">01:30<br /><small>PM</small></div><div><strong>AI Recommendation Systems</strong><p>Room AI-101 · Dr. Hassan</p></div><span className="schedule-dot purple" /></div><div className="schedule-item"><div className="time">03:45<br /><small>PM</small></div><div><strong>Algorithm Review</strong><p>Library · Focus block</p></div><span className="schedule-dot amber" /></div></div></div>
  </motion.div></AnimatePresence></main></div>
}

function Sidebar({ view, setView, mobileOpen, setMobileOpen }: { view: View; setView: (v: View) => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void }) { return <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}><div className="brand"><div className="brand-mark"><Sparkles size={19} /></div><div>Algo<span>Verse</span><small>INTELLIGENT CAMPUS OS</small></div><button className="close-menu" onClick={() => setMobileOpen(false)}><X size={18} /></button></div><div className="profile"><div className="avatar">MY</div><div><strong>Muqaddas Yamin</strong><span>BS Artificial Intelligence</span></div><ChevronRight size={15} className="muted-icon" /></div><div className="nav-label">WORKSPACE</div><nav>{nav.map(item => <button className={view === item.label ? 'nav-item active' : 'nav-item'} key={item.label} onClick={() => { setView(item.label); setMobileOpen(false) }}><item.icon size={18} /><span>{item.label}</span>{item.badge && <em>{item.badge}</em>}</button>)}</nav><div className="nav-label">SYSTEM</div><nav><button className="nav-item"><Settings2 size={18} /><span>Settings</span></button><button className="nav-item"><CircleHelp size={18} /><span>Help center</span></button></nav><div className="side-footer"><div className="engine-status"><span />DSA engine online</div><p>v0.1.0 · Semester build</p></div></aside> }
function Topbar({ date, onMenu }: { date: string; onMenu?: () => void }) { const openMenu = onMenu ?? (() => document.querySelector('.sidebar')?.classList.toggle('open')); return <header className="topbar"><button className="menu-btn" aria-label="Open navigation menu" onClick={openMenu}><Menu size={20} /></button><div className="crumb"><span>Workspace</span><ChevronRight size={14} /><strong>Overview</strong></div><div className="top-actions"><div className="search"><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></div><button className="top-icon"><Bell size={18} /><i /></button><div className="date"><Clock3 size={15} />{date}</div></div></header> }

export default App
