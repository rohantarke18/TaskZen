import React, { useState, useEffect } from 'react';
import './App.css';

// ─── Icons (inline SVG) ────────────────────────────────────────────────────
const Icon = ({ name, size = 16, className = '' }) => {
  const icons = {
    sun: <><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></>,
    moon: <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    flag: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    list: <><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>,
    zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    inbox: <><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>,
    star: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    menu: <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {icons[name]}
    </svg>
  );
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const PRIORITY = {
  critical: { label: 'Critical', color: 'prio-critical' },
  high:     { label: 'High',     color: 'prio-high' },
  medium:   { label: 'Medium',   color: 'prio-medium' },
  low:      { label: 'Low',      color: 'prio-low' },
};

const CATEGORY = {
  work:     { label: 'Work',     color: 'cat-work' },
  personal: { label: 'Personal', color: 'cat-personal' },
  learning: { label: 'Learning', color: 'cat-learning' },
  health:   { label: 'Health',   color: 'cat-health' },
  creative: { label: 'Creative', color: 'cat-creative' },
};

const STATUS = {
  todo:        { label: 'To do',       dot: 'dot-todo' },
  inprogress:  { label: 'In progress', dot: 'dot-progress' },
  review:      { label: 'Review',      dot: 'dot-review' },
  done:        { label: 'Done',        dot: 'dot-done' },
};

function formatDate(str) {
  if (!str) return null;
  const d = new Date(str + 'T00:00:00');
  const now = new Date(); now.setHours(0,0,0,0);
  const diff = Math.round((d - now) / 86400000);
  if (diff < 0) return { text: `${Math.abs(diff)}d overdue`, overdue: true };
  if (diff === 0) return { text: 'Due today', overdue: false, today: true };
  if (diff === 1) return { text: 'Due tomorrow', overdue: false };
  if (diff <= 7) return { text: `Due in ${diff}d`, overdue: false };
  return { text: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), overdue: false };
}

const SAMPLE_TASKS = [
  { id: 1, title: 'Redesign the onboarding screens', desc: 'New illustrations, updated copy, and a smoother 3-step flow.', priority: 'high', category: 'work', status: 'inprogress', due: '2025-06-16', starred: false, subtasks: [{text:'Wireframes',done:true},{text:'Illustrations',done:true},{text:'Handoff to dev',done:false}] },
  { id: 2, title: 'Fix payment gateway timeout bug', desc: 'Stripe webhook failing on orders above ₹50k. Traced to server timeout config.', priority: 'critical', category: 'work', status: 'todo', due: '2025-06-15', starred: true, subtasks: [{text:'Reproduce locally',done:true},{text:'Fix & test',done:false},{text:'Deploy hotfix',done:false}] },
  { id: 3, title: 'Read Atomic Habits — ch. 8–12', desc: 'Focus on the chapter on habit stacking and environment design.', priority: 'low', category: 'learning', status: 'todo', due: '2025-06-22', starred: false, subtasks: [] },
  { id: 4, title: 'Write unit tests for auth module', desc: 'Cover login, signup, token refresh, and logout edge cases.', priority: 'high', category: 'work', status: 'review', due: '2025-06-14', starred: false, subtasks: [{text:'Login tests',done:true},{text:'Signup tests',done:true},{text:'Token refresh',done:false}] },
  { id: 5, title: 'Morning run — 5 km', desc: 'Keep pace under 6 min/km. Stretch after.', priority: 'medium', category: 'health', status: 'done', due: '2025-06-13', starred: false, subtasks: [] },
  { id: 6, title: 'Portfolio case study — MediSync', desc: 'Document the UI/UX process, decisions, and outcome metrics.', priority: 'medium', category: 'creative', status: 'todo', due: '2025-06-28', starred: true, subtasks: [{text:'Outline sections',done:false},{text:'Write draft',done:false},{text:'Add screenshots',done:false}] },
  { id: 7, title: 'Update README with setup guide', desc: 'Add env variables section and deployment steps for Vercel.', priority: 'low', category: 'work', status: 'done', due: '2025-06-12', starred: false, subtasks: [] },
];

// ─── Components ──────────────────────────────────────────────────────────────

function Sidebar({ active, setActive, tasks, dark, isOpen, onClose }) {
  const counts = {
    all:        tasks.length,
    today:      tasks.filter(t => t.due === new Date().toISOString().slice(0,10) && t.status !== 'done').length,
    starred:    tasks.filter(t => t.starred).length,
    inprogress: tasks.filter(t => t.status === 'inprogress').length,
    done:       tasks.filter(t => t.status === 'done').length,
  };

  const navItems = [
    { id: 'all',        label: 'All tasks',   icon: 'inbox' },
    { id: 'today',      label: 'Due today',   icon: 'clock' },
    { id: 'starred',    label: 'Starred',     icon: 'star' },
    { id: 'inprogress', label: 'In progress', icon: 'zap' },
    { id: 'done',       label: 'Completed',   icon: 'check' },
  ];

  const handleNav = (id) => {
    setActive(id);
    onClose();
  };

  return (
    <>
      {/* Backdrop for mobile */}
      <div className={`sidebar-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">TZ</div>
          <div>
            <div className="brand-name">TaskZen</div>
            <div className="brand-sub">Personal workspace</div>
          </div>
          <button className="sidebar-close-btn" onClick={onClose}>
            <Icon name="x" size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-label">Views</p>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? 'nav-item--active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              <Icon name={item.icon} size={15} />
              <span>{item.label}</span>
              {counts[item.id] > 0 && <span className="nav-badge">{counts[item.id]}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-cats">
          <p className="nav-label">Categories</p>
          {Object.entries(CATEGORY).map(([key, val]) => (
            <button key={key} className={`nav-item ${active === key ? 'nav-item--active' : ''}`} onClick={() => handleNav(key)}>
              <span className={`cat-dot ${val.color}`}></span>
              <span>{val.label}</span>
              <span className="nav-badge">{tasks.filter(t => t.category === key).length}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="user-row">
            <div className="user-avatar">RK</div>
            <div>
              <div className="user-name">Rohan K.</div>
              <div className="user-plan">Free plan</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function TaskCard({ task, onToggleDone, onDelete, onStar, onClick }) {
  const due = formatDate(task.due);
  const prio = PRIORITY[task.priority];
  const cat = CATEGORY[task.category];
  const done = task.status === 'done';
  const subtasksDone = task.subtasks.filter(s => s.done).length;
  const subtasksTotal = task.subtasks.length;
  const pct = subtasksTotal > 0 ? Math.round((subtasksDone / subtasksTotal) * 100) : null;

  return (
    <div className={`task-card ${done ? 'task-card--done' : ''}`} data-prio={task.priority} onClick={() => onClick(task)}>
      <div className="card-top">
        <button className={`check-btn ${done ? 'check-btn--done' : ''}`} onClick={e => { e.stopPropagation(); onToggleDone(task.id); }}>
          {done && <Icon name="check" size={10} />}
        </button>
        <div className="card-main">
          <div className="card-title-row">
            <span className={`card-title ${done ? 'card-title--done' : ''}`}>{task.title}</span>
            <button className={`star-btn ${task.starred ? 'star-btn--active' : ''}`} onClick={e => { e.stopPropagation(); onStar(task.id); }}>
              <Icon name="star" size={13} />
            </button>
          </div>
          {task.desc && <p className="card-desc">{task.desc}</p>}
        </div>
      </div>

      <div className="card-footer">
        <span className={`prio-badge ${prio.color}`}>{prio.label}</span>
        <span className={`cat-badge ${cat.color}`}>{cat.label}</span>
        {due && (
          <span className={`due-tag ${due.overdue ? 'due-tag--overdue' : due.today ? 'due-tag--today' : ''}`}>
            <Icon name="calendar" size={11} />
            {due.text}
          </span>
        )}
        {pct !== null && (
          <span className="progress-tag">
            <span className="progress-mini"><span className="progress-fill" style={{ width: pct + '%' }}/></span>
            {subtasksDone}/{subtasksTotal}
          </span>
        )}
        <button className="delete-btn" onClick={e => { e.stopPropagation(); onDelete(task.id); }}>
          <Icon name="trash" size={13} />
        </button>
      </div>
    </div>
  );
}

function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(task ? { ...task } : {
    title: '', desc: '', priority: 'medium', category: 'work',
    status: 'todo', due: '', starred: false, subtasks: [],
  });
  const [newSub, setNewSub] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addSub = () => {
    if (!newSub.trim()) return;
    set('subtasks', [...form.subtasks, { text: newSub.trim(), done: false }]);
    setNewSub('');
  };

  const toggleSub = (i) => {
    const subs = [...form.subtasks];
    subs[i] = { ...subs[i], done: !subs[i].done };
    set('subtasks', subs);
  };

  const removeSub = (i) => set('subtasks', form.subtasks.filter((_, idx) => idx !== i));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit task' : 'New task'}</h2>
          <button className="modal-close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label className="field-label">Title</label>
            <input className="field-input" placeholder="What needs to be done?" value={form.title} onChange={e => set('title', e.target.value)} autoFocus />
          </div>
          <div className="field">
            <label className="field-label">Description</label>
            <textarea className="field-input field-textarea" placeholder="Add context, links, or notes…" value={form.desc} onChange={e => set('desc', e.target.value)} />
          </div>
          <div className="field-row">
            <div className="field">
              <label className="field-label">Priority</label>
              <select className="field-input" value={form.priority} onChange={e => set('priority', e.target.value)}>
                {Object.entries(PRIORITY).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="field-label">Category</label>
              <select className="field-input" value={form.category} onChange={e => set('category', e.target.value)}>
                {Object.entries(CATEGORY).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label className="field-label">Status</label>
              <select className="field-input" value={form.status} onChange={e => set('status', e.target.value)}>
                {Object.entries(STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="field-label">Due date</label>
              <input className="field-input" type="date" value={form.due} onChange={e => set('due', e.target.value)} />
            </div>
          </div>

          {form.subtasks.length > 0 && (
            <div className="field">
              <label className="field-label">Subtasks</label>
              <div className="subtask-list">
                {form.subtasks.map((s, i) => (
                  <div key={i} className="subtask-row">
                    <button className={`check-btn ${s.done ? 'check-btn--done' : ''}`} style={{width:20,height:20,minWidth:20}} onClick={() => toggleSub(i)}>
                      {s.done && <Icon name="check" size={9} />}
                    </button>
                    <span className={s.done ? 'subtask-done-text' : ''}>{s.text}</span>
                    <button className="delete-btn" style={{marginLeft:'auto', opacity:1}} onClick={() => removeSub(i)}>
                      <Icon name="x" size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="field">
            <label className="field-label">Add subtask</label>
            <div className="subtask-add-row">
              <input className="field-input" placeholder="Subtask title…" value={newSub} onChange={e => setNewSub(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSub()} />
              <button className="btn-ghost" onClick={addSub}><Icon name="plus" size={15} /></button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => form.title.trim() && onSave(form)}>
            {task ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </div>
    </div>
  );
}

function StatsBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter(t => t.status === 'done').length;
  const overdue = tasks.filter(t => t.due && new Date(t.due + 'T00:00:00') < new Date() && t.status !== 'done').length;
  const critical = tasks.filter(t => t.priority === 'critical' && t.status !== 'done').length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const stats = [
    { num: total,    lbl: 'Total',     icon: 'inbox',  cls: 'stat-icon--purple' },
    { num: done,     lbl: 'Done',      icon: 'check',  cls: 'stat-icon--green' },
    { num: overdue,  lbl: 'Overdue',   icon: 'clock',  cls: 'stat-icon--red' },
    { num: critical, lbl: 'Critical',  icon: 'flag',   cls: 'stat-icon--orange' },
  ];

  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div className="stat-card" key={i}>
          <div className={`stat-icon ${s.cls}`}>
            <Icon name={s.icon} size={14} />
          </div>
          <div className="stat-info">
            <div className="stat-num">{s.num}</div>
            <div className="stat-lbl">{s.lbl}</div>
          </div>
        </div>
      ))}
      <div className="progress-stat-wrap">
        <div className="progress-label">Overall progress</div>
        <div className="progress-row">
          <div className="progress-track">
            <div className="progress-fill-main" style={{ width: pct + '%' }} />
          </div>
          <span className="progress-pct">{pct}%</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('tz-dark') === 'true'; } catch { return false; }
  });
  const [tasks, setTasks] = useState(() => {
    try { const s = localStorage.getItem('tz-tasks'); return s ? JSON.parse(s) : SAMPLE_TASKS; } catch { return SAMPLE_TASKS; }
  });
  const [view, setView] = useState('all');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('priority');
  const [modal, setModal] = useState(null);
  const [listMode, setListMode] = useState(true);
  const [nextId, setNextId] = useState(() => Math.max(...SAMPLE_TASKS.map(t => t.id)) + 1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('tz-dark', dark); } catch {}
  }, [dark]);

  useEffect(() => {
    try { localStorage.setItem('tz-tasks', JSON.stringify(tasks)); } catch {}
  }, [tasks]);

  // Close sidebar on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setSidebarOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Prevent body scroll when sidebar open on mobile
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const filtered = tasks
    .filter(t => {
      if (view === 'starred') return t.starred;
      if (view === 'today') return t.due === new Date().toISOString().slice(0,10) && t.status !== 'done';
      if (view === 'inprogress') return t.status === 'inprogress';
      if (view === 'done') return t.status === 'done';
      if (Object.keys(CATEGORY).includes(view)) return t.category === view;
      return true;
    })
    .filter(t => !search || t.title.toLowerCase().includes(search.toLowerCase()) || (t.desc||'').toLowerCase().includes(search.toLowerCase()))
    .filter(t => filter === 'all' || t.priority === filter)
    .sort((a, b) => {
      if (sort === 'priority') {
        const order = { critical: 0, high: 1, medium: 2, low: 3 };
        return order[a.priority] - order[b.priority];
      }
      if (sort === 'due') return (a.due || 'z') < (b.due || 'z') ? -1 : 1;
      if (sort === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  const handleSave = (form) => {
    if (form.id) {
      setTasks(ts => ts.map(t => t.id === form.id ? form : t));
    } else {
      setTasks(ts => [...ts, { ...form, id: nextId }]);
      setNextId(n => n + 1);
    }
    setModal(null);
  };

  const toggleDone = (id) => {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));
  };

  const deleteTask = (id) => setTasks(ts => ts.filter(t => t.id !== id));
  const starTask   = (id) => setTasks(ts => ts.map(t => t.id === id ? { ...t, starred: !t.starred } : t));

  const viewLabel = {
    all: 'All tasks', today: 'Due today', starred: 'Starred',
    inprogress: 'In progress', done: 'Completed',
    ...Object.fromEntries(Object.entries(CATEGORY).map(([k,v]) => [k, v.label])),
  }[view];

  const grouped = Object.keys(STATUS).reduce((acc, s) => {
    acc[s] = filtered.filter(t => t.status === s);
    return acc;
  }, {});

  // Mobile bottom nav items
  const mobileNavItems = [
    { id: 'all',        label: 'All',      icon: 'inbox' },
    { id: 'today',      label: 'Today',    icon: 'clock' },
    { id: 'starred',    label: 'Starred',  icon: 'star' },
    { id: 'inprogress', label: 'Progress', icon: 'zap' },
    { id: 'done',       label: 'Done',     icon: 'check' },
  ];

  return (
    <div className="app-root">
      <Sidebar
        active={view}
        setActive={setView}
        tasks={tasks}
        dark={dark}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            {/* Hamburger — mobile only */}
            <button className="hamburger-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Icon name="menu" size={18} />
            </button>
            <h1 className="page-title">{viewLabel}</h1>
            <span className="task-count">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="topbar-right">
            <div className="search-wrap">
              <Icon name="search" size={14} className="search-icon" />
              <input className="search-input" placeholder="Search…" value={search} onChange={e => setSearch(e.target.value)} />
              {search && <button className="search-clear" onClick={() => setSearch('')}><Icon name="x" size={12} /></button>}
            </div>

            {/* These are hidden on mobile via CSS, moved to mobile-toolbar */}
            <select className="ctrl-select" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="all">All priority</option>
              {Object.entries(PRIORITY).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>

            <select className="ctrl-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="priority">Sort: Priority</option>
              <option value="due">Sort: Due date</option>
              <option value="title">Sort: Title</option>
            </select>

            <button className="icon-btn view-toggle" onClick={() => setListMode(m => !m)} title="Toggle view">
              <Icon name={listMode ? 'grid' : 'list'} size={15} />
            </button>

            <button className="icon-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
              <Icon name={dark ? 'sun' : 'moon'} size={15} />
            </button>

            <button className="btn-primary" onClick={() => setModal('new')}>
              <Icon name="plus" size={15} />
              <span className="btn-label">New task</span>
            </button>
          </div>
        </header>

        {/* Mobile filter toolbar */}
        <div className="mobile-toolbar">
          <select className="ctrl-select" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All priority</option>
            {Object.entries(PRIORITY).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <select className="ctrl-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="priority">Priority</option>
            <option value="due">Due date</option>
            <option value="title">Title</option>
          </select>
          <button className="icon-btn" onClick={() => setListMode(m => !m)}>
            <Icon name={listMode ? 'grid' : 'list'} size={15} />
          </button>
        </div>

        <StatsBar tasks={tasks} />

        {/* Task list */}
        <div className="task-area">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Icon name="inbox" size={32} /></div>
              <p className="empty-title">Nothing here</p>
              <p className="empty-sub">Add a task or change your filters.</p>
              <button className="btn-primary" onClick={() => setModal('new')}>
                <Icon name="plus" size={14} /> Create first task
              </button>
            </div>
          ) : listMode ? (
            <div className="task-list">
              {filtered.map(t => (
                <TaskCard key={t.id} task={t} onToggleDone={toggleDone} onDelete={deleteTask} onStar={starTask} onClick={t => setModal(t)} />
              ))}
            </div>
          ) : (
            <div className="grouped-view">
              {Object.entries(STATUS).map(([key, val]) => {
                const group = grouped[key];
                if (group.length === 0) return null;
                return (
                  <div key={key} className="group-section">
                    <div className="group-header">
                      <span className={`status-dot ${val.dot}`}></span>
                      <span className="group-label">{val.label}</span>
                      <span className="group-count">{group.length}</span>
                    </div>
                    <div className="task-list">
                      {group.map(t => (
                        <TaskCard key={t.id} task={t} onToggleDone={toggleDone} onDelete={deleteTask} onStar={starTask} onClick={t => setModal(t)} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile bottom nav */}
        <nav className="mobile-nav">
          <div className="mobile-nav-inner">
            {mobileNavItems.map(item => (
              <button
                key={item.id}
                className={`mobile-nav-btn ${view === item.id ? 'active' : ''}`}
                onClick={() => setView(item.id)}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </main>

      {modal && (
        <TaskModal
          task={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
