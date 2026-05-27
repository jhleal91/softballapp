import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Users, Trophy, BarChart2, Settings, Plus, Trash2,
  ChevronRight, ChevronUp, Check, Share2, RotateCcw,
  AlertCircle, GripVertical, ChevronDown, Moon, Sun
} from 'lucide-react';

// ─── App Themes ───────────────────────────────────────────────────────────────
const APP_THEMES = [
  // ── Dark ──
  {
    id: 'dark-navy', type: 'dark', name: 'Navy', emoji: '🌙',
    bg: '#0a1628', surfaceStrong: 'rgba(8,14,28,0.90)',
    accent: '#22c55e', accentDark: '#16a34a', accentGlow: 'rgba(34,197,94,0.25)',
  },
  {
    id: 'dark-black', type: 'dark', name: 'Negro', emoji: '⬛',
    bg: '#000000', surfaceStrong: 'rgba(0,0,0,0.95)',
    accent: '#22c55e', accentDark: '#16a34a', accentGlow: 'rgba(34,197,94,0.25)',
  },
  {
    id: 'dark-graphite', type: 'dark', name: 'Grafito', emoji: '🩶',
    bg: '#1c1c1e', surfaceStrong: 'rgba(20,20,22,0.90)',
    accent: '#818cf8', accentDark: '#6366f1', accentGlow: 'rgba(129,140,248,0.25)',
  },
  {
    id: 'dark-wine', type: 'dark', name: 'Vino', emoji: '🍷',
    bg: '#1a0a12', surfaceStrong: 'rgba(20,6,12,0.90)',
    accent: '#f43f5e', accentDark: '#e11d48', accentGlow: 'rgba(244,63,94,0.25)',
  },
  {
    id: 'dark-forest', type: 'dark', name: 'Bosque', emoji: '🌲',
    bg: '#0d1f12', surfaceStrong: 'rgba(8,18,10,0.90)',
    accent: '#4ade80', accentDark: '#22c55e', accentGlow: 'rgba(74,222,128,0.25)',
  },
  {
    id: 'dark-ocean', type: 'dark', name: 'Océano', emoji: '🌊',
    bg: '#050d1f', surfaceStrong: 'rgba(4,10,24,0.90)',
    accent: '#38bdf8', accentDark: '#0ea5e9', accentGlow: 'rgba(56,189,248,0.25)',
  },
  // ── Light ──
  {
    id: 'light-white', type: 'light', name: 'Blanco', emoji: '☀️',
    bg: '#f8fafc', surfaceStrong: 'rgba(255,255,255,0.95)',
    accent: '#16a34a', accentDark: '#15803d', accentGlow: 'rgba(22,163,74,0.20)',
  },
  {
    id: 'light-sky', type: 'light', name: 'Cielo', emoji: '🌤️',
    bg: '#eff6ff', surfaceStrong: 'rgba(239,246,255,0.95)',
    accent: '#2563eb', accentDark: '#1d4ed8', accentGlow: 'rgba(37,99,235,0.20)',
  },
  {
    id: 'light-warm', type: 'light', name: 'Cálido', emoji: '🌅',
    bg: '#fef9f0', surfaceStrong: 'rgba(254,249,240,0.95)',
    accent: '#d97706', accentDark: '#b45309', accentGlow: 'rgba(217,119,6,0.20)',
  },
  {
    id: 'light-rose', type: 'light', name: 'Rosa', emoji: '🌸',
    bg: '#fff1f5', surfaceStrong: 'rgba(255,241,245,0.95)',
    accent: '#e11d48', accentDark: '#be123c', accentGlow: 'rgba(225,29,72,0.20)',
  },
  {
    id: 'light-mint', type: 'light', name: 'Menta', emoji: '🍃',
    bg: '#f0fdf4', surfaceStrong: 'rgba(240,253,244,0.95)',
    accent: '#15803d', accentDark: '#166534', accentGlow: 'rgba(21,128,61,0.20)',
  },
  {
    id: 'light-slate', type: 'light', name: 'Pizarra', emoji: '🌫️',
    bg: '#f1f5f9', surfaceStrong: 'rgba(241,245,249,0.95)',
    accent: '#475569', accentDark: '#334155', accentGlow: 'rgba(71,85,105,0.20)',
  },
];

function getTheme(id) {
  return APP_THEMES.find(t => t.id === id) || APP_THEMES[0];
}

function applyTheme(theme) {
  const r = document.documentElement.style;
  r.setProperty('--accent',        theme.accent);
  r.setProperty('--accent-dark',   theme.accentDark);
  r.setProperty('--accent-glow',   theme.accentGlow);
  r.setProperty('--bg',            theme.bg);
  r.setProperty('--surface-strong',theme.surfaceStrong);
  r.setProperty('--surface',       theme.type === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)');
  r.setProperty('--border',        theme.type === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)');
  r.setProperty('--t1', theme.type === 'dark' ? '#ffffff' : '#0f172a');
  r.setProperty('--t2', theme.type === 'dark' ? '#9ca3af' : '#475569');
  r.setProperty('--t3', theme.type === 'dark' ? '#6b7280' : '#64748b');
  r.setProperty('--t4', theme.type === 'dark' ? '#4b5563' : '#94a3b8');
  document.documentElement.setAttribute('data-theme', theme.type);
}

// ─── MLB Team Colors (for team customization only, no templates) ──────────────
const MLB_COLORS = {
  'Navies & Blues':   ['#003087','#002D62','#003278','#005A9C','#134A8E','#002D72','#0E3386','#0C2C56','#002B5C','#004687'],
  'Reds & Crimsons':  ['#BD3039','#C0111F','#CE1141','#E81828','#C41E3A','#BA0021','#A71930','#D31145','#CC3433'],
  'Oranges & Golds':  ['#EB6E1F','#FD5A1E','#FF5910','#FDB827','#EFB21E','#FFC52F','#FFC425','#C09A5B'],
  'Greens & Specials':['#003831','#005C5C','#333366','#2F241D','#27251F','#13274F','#C4CED4'],
};

// ─── Default State ────────────────────────────────────────────────────────────
const DEFAULT_STATE = {
  themeId: 'dark-navy',
  teams: [
    {
      id: 1, name: 'Equipo Rojo', emoji: '🦅', color: '#ef4444',
      players: [
        { id: 1, name: 'García',    number: 1,  pos: 'CF', ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 2, name: 'Martínez',  number: 7,  pos: 'SS', ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 3, name: 'López',     number: 12, pos: '1B', ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 4, name: 'Rodríguez', number: 3,  pos: 'C',  ab:0, h:0, rbi:0, bb:0, k:0 },
      ],
    },
    {
      id: 2, name: 'Equipo Azul', emoji: '⚡', color: '#3b82f6',
      players: [
        { id: 5, name: 'Hernández', number: 9,  pos: 'P',  ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 6, name: 'González',  number: 22, pos: '3B', ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 7, name: 'Jiménez',   number: 44, pos: 'RF', ab:0, h:0, rbi:0, bb:0, k:0 },
        { id: 8, name: 'Torres',    number: 5,  pos: 'LF', ab:0, h:0, rbi:0, bb:0, k:0 },
      ],
    },
  ],
  score: { 1:[0,0], 2:[0,0], 3:[0,0], 4:[0,0], 5:[0,0], 6:[0,0], 7:[0,0] },
  innings: 7,
  currentInning: 1,
};

function loadState() {
  try {
    const saved = localStorage.getItem('softball-state');
    return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
  } catch { return DEFAULT_STATE; }
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, visible, type = 'success' }) {
  if (!message) return null;
  return (
    <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl text-white font-dm font-medium text-sm shadow-2xl transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
      style={{ background: type === 'error' ? '#ef4444' : 'var(--accent-dark)' }}>
      <div className="flex items-center gap-2">
        {type === 'success' && <Check size={16} />}
        {type === 'error'   && <AlertCircle size={16} />}
        {message}
      </div>
    </div>
  );
}

// ─── Scoreboard Header ────────────────────────────────────────────────────────
function ScoreboardHeader({ teams, score, innings, currentInning }) {
  const t1 = Object.values(score).reduce((s, r) => s + (r[0] || 0), 0);
  const t2 = Object.values(score).reduce((s, r) => s + (r[1] || 0), 0);

  return (
    <div className="glass-dark sticky top-0 z-10 pt-safe">
      <div className="px-4 pt-4 pb-2">
        {/* Team names row */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xl">{teams[0].emoji}</span>
            <span className="font-bebas text-lg tracking-wider truncate max-w-[80px] text-white">{teams[0].name}</span>
          </div>
          <div className="flex flex-col items-center px-4">
            <span className="font-bebas text-xs tracking-widest" style={{ color: 'var(--t3)' }}>INNING</span>
            <span className="font-bebas text-lg" style={{ color: 'var(--accent)' }}>{currentInning}</span>
          </div>
          <div className="flex items-center gap-2 flex-1 justify-end">
            <span className="font-bebas text-lg tracking-wider truncate max-w-[80px] text-right text-white">{teams[1].name}</span>
            <span className="text-xl">{teams[1].emoji}</span>
          </div>
        </div>

        {/* Big score */}
        <div className="flex items-center justify-center gap-8 mb-3">
          <span className="font-bebas text-5xl text-white" style={{ textShadow: `0 0 20px ${teams[0].color}` }}>{t1}</span>
          <span className="font-bebas text-2xl" style={{ color: 'var(--t3)' }}>-</span>
          <span className="font-bebas text-5xl text-white" style={{ textShadow: `0 0 20px ${teams[1].color}` }}>{t2}</span>
        </div>

        {/* Innings grid */}
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-center min-w-[280px]">
            <thead>
              <tr>
                <td className="font-dm text-xs pb-1 w-16 text-left" style={{ color: 'var(--t3)' }}>EQUIPO</td>
                {Array.from({ length: innings }, (_, i) => (
                  <td key={i+1} className="font-bebas text-sm pb-1 w-8"
                    style={{ color: currentInning === i+1 ? 'var(--accent)' : 'var(--t3)' }}>{i+1}</td>
                ))}
                <td className="font-bebas text-yellow-400 text-sm pb-1 w-10">R</td>
              </tr>
            </thead>
            <tbody>
              {[0,1].map(ti => (
                <tr key={ti}>
                  <td className="text-left"><span className="text-sm">{teams[ti].emoji}</span></td>
                  {Array.from({ length: innings }, (_, i) => (
                    <td key={i+1} className="font-bebas text-lg"
                      style={{ color: currentInning === i+1 ? 'var(--t1)' : 'var(--t2)' }}>
                      {score[i+1]?.[ti] ?? 0}
                    </td>
                  ))}
                  <td className="font-bebas text-xl text-yellow-400">
                    {Object.values(score).reduce((s, r) => s + (r[ti] || 0), 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Player Card ──────────────────────────────────────────────────────────────
function PlayerCard({ player, index, teamColor, onDelete, onDragStart, onDrop, draggingId }) {
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const startX = useRef(null);
  const avg = player.ab > 0 ? (player.h / player.ab).toFixed(3).replace('0.', '.') : '.000';

  return (
    <div className={`relative overflow-hidden mb-3 rounded-2xl transition-all duration-200 ${draggingId === player.id ? 'opacity-40 scale-95' : ''}`}
      draggable onDragStart={() => onDragStart(player.id)}
      onDragOver={e => e.preventDefault()} onDrop={() => onDrop(player.id)}>
      <div className="absolute inset-0 bg-red-600 rounded-2xl flex items-center justify-end pr-6">
        <Trash2 size={24} className="text-white" />
      </div>
      <div className="glass rounded-2xl p-4 relative"
        style={{ transform: `translateX(${swipeX}px)`, transition: swiping ? 'none' : 'transform 0.3s ease' }}
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchMove={e => {
          if (startX.current === null) return;
          const dx = e.touches[0].clientX - startX.current;
          if (dx < 0) { setSwiping(true); setSwipeX(Math.max(dx, -100)); }
        }}
        onTouchEnd={() => {
          if (swipeX < -60) onDelete(player.id);
          else { setSwiping(false); setSwipeX(0); }
          startX.current = null;
        }}>
        <div className="flex items-center gap-3">
          <div style={{ color: 'var(--t4)' }}><GripVertical size={18} /></div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: `${teamColor}22`, border: `1px solid ${teamColor}55` }}>
            <span className="font-bebas text-lg" style={{ color: teamColor }}>{index + 1}</span>
          </div>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${teamColor}33, ${teamColor}11)` }}>
            <span className="font-bebas text-xl text-white">#{player.number}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-dm font-semibold text-base truncate text-white">{player.name}</p>
            <span className="font-dm text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ background: `${teamColor}22`, color: teamColor }}>{player.pos}</span>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-bebas text-2xl text-white">{avg}</p>
            <p className="font-dm text-xs" style={{ color: 'var(--t3)' }}>{player.h}/{player.ab}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Add Player Modal ─────────────────────────────────────────────────────────
function AddPlayerModal({ onAdd, onClose, teamColor }) {
  const [form, setForm] = useState({ name: '', number: '', pos: 'CF' });
  const positions = ['P','C','1B','2B','3B','SS','LF','CF','RF','DP'];
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="glass-dark w-full max-w-md rounded-t-3xl p-6 pb-10 animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className="w-12 h-1 rounded-full mx-auto mb-6" style={{ background: 'var(--t4)' }} />
        <h3 className="font-bebas text-2xl tracking-wider mb-4 text-white">AGREGAR JUGADOR</h3>
        <div className="space-y-3">
          <input type="text" placeholder="Nombre del jugador" autoFocus
            className="w-full glass rounded-xl px-4 py-3 font-dm placeholder-gray-500 outline-none text-white"
            value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="tel" placeholder="Número de camiseta"
            className="w-full glass rounded-xl px-4 py-3 font-dm placeholder-gray-500 outline-none text-white"
            value={form.number} onChange={e => setForm({ ...form, number: e.target.value.replace(/\D/, '') })} />
          <div>
            <p className="font-dm text-sm mb-2" style={{ color: 'var(--t2)' }}>Posición</p>
            <div className="flex flex-wrap gap-2">
              {positions.map(pos => (
                <button key={pos} onClick={() => setForm({ ...form, pos })}
                  className="px-3 py-1.5 rounded-lg font-bebas text-lg tracking-wider transition-all"
                  style={form.pos === pos
                    ? { background: teamColor, color: 'white' }
                    : { background: 'var(--surface)', color: 'var(--t2)', border: '1px solid var(--border)' }}>
                  {pos}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button onClick={() => { if (!form.name.trim() || !form.number) return; onAdd({ name: form.name.trim(), number: parseInt(form.number), pos: form.pos }); }}
          className="w-full mt-6 py-4 rounded-2xl font-bebas text-xl tracking-wider text-white active:scale-95 transition-all"
          style={{ background: `linear-gradient(135deg, ${teamColor}, ${teamColor}bb)` }}>
          AGREGAR JUGADOR
        </button>
      </div>
    </div>
  );
}

// ─── Lineup Tab ───────────────────────────────────────────────────────────────
function LineupTab({ teams, setTeams, showToast }) {
  const [activeTeam, setActiveTeam] = useState(0);
  const [showAdd, setShowAdd] = useState(false);
  const [draggingId, setDraggingId] = useState(null);
  const team = teams[activeTeam];

  const handleAdd = (data) => {
    setTeams(prev => prev.map((t, i) => i === activeTeam
      ? { ...t, players: [...t.players, { id: Date.now(), ...data, ab:0, h:0, rbi:0, bb:0, k:0 }] } : t));
    setShowAdd(false); showToast('Jugador agregado');
  };
  const handleDelete = (id) => {
    setTeams(prev => prev.map((t, i) => i === activeTeam ? { ...t, players: t.players.filter(p => p.id !== id) } : t));
    showToast('Jugador eliminado', 'error');
  };
  const handleDrop = (targetId) => {
    if (draggingId === targetId) return;
    setTeams(prev => prev.map((t, i) => {
      if (i !== activeTeam) return t;
      const ps = [...t.players];
      const from = ps.findIndex(p => p.id === draggingId);
      const to   = ps.findIndex(p => p.id === targetId);
      const [m] = ps.splice(from, 1);
      ps.splice(to, 0, m);
      return { ...t, players: ps };
    }));
    setDraggingId(null);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 flex gap-3">
        {teams.map((t, i) => (
          <button key={t.id} onClick={() => setActiveTeam(i)}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-dm font-semibold text-sm transition-all"
            style={activeTeam === i
              ? { background: `linear-gradient(135deg, ${t.color}cc, ${t.color}55)`, color: 'white', boxShadow: `0 0 20px ${t.color}44` }
              : { background: 'var(--surface)', color: 'var(--t3)', border: '1px solid var(--border)' }}>
            <span>{t.emoji}</span><span className="truncate">{t.name}</span>
          </button>
        ))}
      </div>

      <div className="px-4 py-2 flex items-center justify-between">
        <span className="font-bebas text-3xl text-white">{team.players.length}
          <span className="text-xl ml-1" style={{ color: 'var(--t3)' }}>JUGADORES</span>
        </span>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-dm font-medium text-sm text-white active:scale-95 transition-all"
          style={{ background: `linear-gradient(135deg, ${team.color}, ${team.color}bb)` }}>
          <Plus size={16} /> Agregar
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-4">
        {team.players.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Users size={48} className="mb-4" style={{ color: 'var(--t4)' }} />
            <p className="font-bebas text-2xl" style={{ color: 'var(--t3)' }}>SIN JUGADORES</p>
            <p className="font-dm text-sm mt-1" style={{ color: 'var(--t3)' }}>Toca "Agregar" para comenzar</p>
          </div>
        ) : (
          <div className="animate-slide-up">
            <p className="font-dm text-xs mb-3 flex items-center gap-1" style={{ color: 'var(--t3)' }}>
              <GripVertical size={12} /> Arrastra para reordenar · Desliza para eliminar
            </p>
            {team.players.map((p, i) => (
              <PlayerCard key={p.id} player={p} index={i} teamColor={team.color}
                onDelete={handleDelete} onDragStart={setDraggingId} onDrop={handleDrop} draggingId={draggingId} />
            ))}
          </div>
        )}
      </div>

      {showAdd && <AddPlayerModal onAdd={handleAdd} onClose={() => setShowAdd(false)} teamColor={team.color} />}
    </div>
  );
}

// ─── Scoreboard Tab ───────────────────────────────────────────────────────────
function ScoreboardTab({ teams, score, setScore, innings, currentInning, setCurrentInning, showToast }) {
  const [selectedTeam, setSelectedTeam] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const current = score[currentInning]?.[selectedTeam] ?? 0;
  const t1Total = Object.values(score).reduce((s, r) => s + (r[0] || 0), 0);
  const t2Total = Object.values(score).reduce((s, r) => s + (r[1] || 0), 0);
  const team = teams[selectedTeam];

  const addRun = (delta) => {
    const next = Math.max(0, current + delta);
    setScore(prev => ({ ...prev, [currentInning]: prev[currentInning].map((v, i) => i === selectedTeam ? next : v) }));
    if (delta > 0) { setAnimating(true); setTimeout(() => setAnimating(false), 600); }
  };
  const setDirect = (val) => {
    setScore(prev => ({ ...prev, [currentInning]: prev[currentInning].map((v, i) => i === selectedTeam ? Math.max(0, parseInt(val) || 0) : v) }));
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto scrollbar-hide px-4 pb-4 animate-slide-up">
      <div className="text-center py-4">
        <p className="font-bebas text-xl tracking-widest" style={{ color: 'var(--accent)' }}>INNING ACTUAL</p>
        <p className="font-bebas text-6xl text-white">{currentInning}</p>
      </div>

      <div className="flex gap-3 mb-4">
        {teams.map((t, i) => (
          <button key={t.id} onClick={() => setSelectedTeam(i)}
            className="flex-1 py-3 rounded-2xl font-bebas text-xl tracking-wider transition-all"
            style={selectedTeam === i
              ? { background: `linear-gradient(135deg, ${t.color}cc, ${t.color}55)`, color: 'white' }
              : { background: 'var(--surface)', color: 'var(--t3)', border: '1px solid var(--border)' }}>
            {t.emoji} {t.name}
          </button>
        ))}
      </div>

      <div className={`glass rounded-3xl p-6 mb-4 text-center transition-all duration-300 ${animating ? 'scale-105' : ''}`}
        style={{ boxShadow: animating ? `0 0 40px ${team.color}66` : 'none' }}>
        <p className="font-dm text-sm mb-1" style={{ color: 'var(--t2)' }}>{team.name} — Inning {currentInning}</p>
        <p className="font-bebas text-8xl text-white inline-block transition-all duration-300"
          style={{ transform: animating ? 'scale(1.25)' : 'scale(1)', textShadow: animating ? `0 0 30px ${team.color}` : 'none' }}>
          {current}
        </p>
        <p className="font-dm text-sm" style={{ color: 'var(--t3)' }}>carreras este inning</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <button onClick={() => addRun(-1)} className="glass py-5 rounded-2xl font-bebas text-3xl text-red-400 active:scale-95 transition-all border border-red-500/20">
          − 1
        </button>
        <button onClick={() => addRun(1)} className="py-5 rounded-2xl font-bebas text-3xl text-white active:scale-95 transition-all"
          style={{ background: `linear-gradient(135deg, ${team.color}, ${team.color}bb)`, boxShadow: `0 4px 20px ${team.color}44` }}>
          + 1 CARRERA
        </button>
      </div>

      <p className="font-dm text-xs text-center mb-3" style={{ color: 'var(--t3)' }}>O ingresa el total directo:</p>
      <div className="glass rounded-2xl p-4 mb-4">
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map((key, idx) => (
            <button key={idx}
              onClick={() => {
                if (key === '⌫') { const s = String(current); setDirect(s.length > 1 ? parseInt(s.slice(0,-1)) : 0); }
                else if (key === '✓') showToast('Puntaje guardado');
                else { const s = String(current); setDirect(s === '0' ? String(key) : s + String(key)); }
              }}
              className="h-14 rounded-xl font-bebas text-2xl active:scale-90 transition-all"
              style={key === '✓'
                ? { background: `linear-gradient(135deg, ${team.color}, ${team.color}bb)`, color: 'white' }
                : key === '⌫'
                  ? { background: 'rgba(239,68,68,0.12)', color: '#f87171' }
                  : { background: 'var(--surface)', color: 'var(--t1)', border: '1px solid var(--border)' }}>
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-4 mb-4">
        <p className="font-bebas text-lg tracking-wider mb-3" style={{ color: 'var(--t2)' }}>TODOS LOS INNINGS</p>
        <div className="space-y-2">
          {Array.from({ length: innings }, (_, i) => i+1).map(inn => (
            <div key={inn} className="flex items-center gap-3 p-3 rounded-xl"
              style={currentInning === inn
                ? { background: 'var(--accent-glow)', border: '1px solid var(--accent)', borderOpacity: 0.4 }
                : { background: 'var(--surface)' }}>
              <span className="font-bebas text-xl w-6" style={{ color: currentInning === inn ? 'var(--accent)' : 'var(--t3)' }}>{inn}</span>
              <div className="flex-1 flex gap-2">
                {teams.map((t, ti) => (
                  <div key={ti} className="flex-1 text-center">
                    <span className="font-dm text-xs" style={{ color: 'var(--t3)' }}>{t.emoji}</span>
                    <p className="font-bebas text-xl" style={{ color: t.color }}>{score[inn]?.[ti] ?? 0}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {currentInning < innings && (
        <button onClick={() => setShowModal(true)}
          className="w-full py-4 rounded-2xl font-bebas text-xl tracking-wider text-white glass active:scale-95 transition-all flex items-center justify-center gap-2 mb-4"
          style={{ borderColor: 'var(--accent)', borderWidth: 1 }}>
          <ChevronRight size={20} style={{ color: 'var(--accent)' }} />
          SIGUIENTE INNING ({currentInning + 1})
        </button>
      )}

      {currentInning === innings && (
        <div className="glass rounded-2xl p-4 text-center mb-4 border border-yellow-500/30">
          <Trophy size={32} className="text-yellow-400 mx-auto mb-2" />
          <p className="font-bebas text-2xl text-yellow-400">JUEGO TERMINADO</p>
          <p className="font-bebas text-4xl text-white mt-1">
            {t1Total > t2Total ? teams[0].name : t1Total < t2Total ? teams[1].name : 'EMPATE'}
          </p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-6">
          <div className="glass-dark rounded-3xl p-6 w-full max-w-sm animate-bounce-in">
            <div className="flex items-center gap-3 mb-4">
              <ChevronUp size={24} style={{ color: 'var(--accent)' }} />
              <h3 className="font-bebas text-2xl text-white">NUEVA ENTRADA</h3>
            </div>
            <p className="font-dm text-sm mb-6" style={{ color: 'var(--t2)' }}>¿Comenzar el inning {currentInning + 1}?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 py-4 rounded-2xl glass font-bebas text-xl active:scale-95" style={{ color: 'var(--t2)' }}>CANCELAR</button>
              <button onClick={() => { setCurrentInning(p => p+1); setShowModal(false); showToast(`Inning ${currentInning+1} comenzado`); }}
                className="flex-1 py-4 rounded-2xl font-bebas text-xl text-white active:scale-95"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))' }}>CONFIRMAR</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Stats Tab ────────────────────────────────────────────────────────────────
function StatsTab({ teams, setTeams, showToast }) {
  const [activeTeam, setActiveTeam] = useState(0);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const team = teams[activeTeam];
  const avg = (p) => p.ab > 0 ? (p.h / p.ab).toFixed(3).replace('0.', '.') : '.000';

  const updateStat = (id, stat, val) => {
    setTeams(prev => prev.map((t, i) => i === activeTeam
      ? { ...t, players: t.players.map(p => p.id === id ? { ...p, [stat]: Math.max(0, parseInt(val) || 0) } : p) } : t));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 flex gap-3">
        {teams.map((t, i) => (
          <button key={t.id} onClick={() => setActiveTeam(i)}
            className="flex-1 py-3 rounded-2xl font-bebas text-lg tracking-wider transition-all"
            style={activeTeam === i
              ? { background: `linear-gradient(135deg, ${t.color}cc, ${t.color}55)`, color: 'white' }
              : { background: 'var(--surface)', color: 'var(--t3)', border: '1px solid var(--border)' }}>
            {t.emoji} {t.name}
          </button>
        ))}
      </div>

      <div className="px-4 pb-2">
        <div className="glass rounded-xl px-4 py-2 flex justify-between">
          {['#','JUGADOR','AB','H','RBI','BB','K','AVG'].map(h => (
            <span key={h} className="font-bebas text-xs" style={{ color: 'var(--t3)' }}>{h}</span>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-4 space-y-2 animate-slide-up">
        {team.players.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <BarChart2 size={48} className="mb-4" style={{ color: 'var(--t4)' }} />
            <p className="font-bebas text-2xl" style={{ color: 'var(--t3)' }}>SIN DATOS</p>
          </div>
        ) : team.players.map((player, index) => (
          <div key={player.id}>
            <button onClick={() => setEditingPlayer(editingPlayer === player.id ? null : player.id)}
              className="w-full glass rounded-2xl p-3 flex items-center justify-between active:scale-98 transition-all"
              style={editingPlayer === player.id ? { borderColor: team.color, borderWidth: 1 } : {}}>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="font-bebas text-lg w-6" style={{ color: 'var(--t3)' }}>{index + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-dm font-semibold text-sm truncate text-white">{player.name}</p>
                  <p className="font-bebas text-xs" style={{ color: team.color }}>#{player.number} {player.pos}</p>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                {['ab','h','rbi','bb','k'].map(s => (
                  <span key={s} className="font-bebas text-lg w-7 text-center text-white">{player[s]}</span>
                ))}
                <span className="font-bebas text-xl w-12 text-right" style={{ color: 'var(--accent)' }}>{avg(player)}</span>
                <ChevronDown size={16} className={`transition-transform ${editingPlayer === player.id ? 'rotate-180' : ''}`} style={{ color: 'var(--t3)' }} />
              </div>
            </button>

            {editingPlayer === player.id && (
              <div className="glass rounded-2xl p-4 mt-1 animate-slide-up" style={{ borderLeft: `2px solid ${team.color}` }}>
                <p className="font-bebas text-lg mb-3" style={{ color: 'var(--t2)' }}>EDITAR ESTADÍSTICAS</p>
                <div className="grid grid-cols-3 gap-3">
                  {[{key:'ab',label:'AB'},{key:'h',label:'Hits'},{key:'rbi',label:'RBI'},{key:'bb',label:'BB'},{key:'k',label:'K'}].map(({key,label}) => (
                    <div key={key} className="rounded-xl p-3" style={{ background: 'var(--surface)' }}>
                      <p className="font-bebas text-sm mb-1" style={{ color: 'var(--t2)' }}>{label}</p>
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateStat(player.id, key, player[key]-1)}
                          className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 font-bebas text-lg flex items-center justify-center">−</button>
                        <input type="tel" className="flex-1 bg-transparent text-center font-bebas text-xl text-white outline-none"
                          value={player[key]} onChange={e => updateStat(player.id, key, e.target.value)} />
                        <button onClick={() => updateStat(player.id, key, player[key]+1)}
                          className="w-7 h-7 rounded-lg font-bebas text-lg flex items-center justify-center text-white"
                          style={{ background: `${team.color}44` }}>+</button>
                      </div>
                    </div>
                  ))}
                  <div className="rounded-xl p-3" style={{ background: 'var(--surface)' }}>
                    <p className="font-bebas text-sm mb-1" style={{ color: 'var(--t2)' }}>AVG</p>
                    <p className="font-bebas text-xl text-center" style={{ color: 'var(--accent)' }}>{avg(player)}</p>
                  </div>
                </div>
                <button onClick={() => { setEditingPlayer(null); showToast('Stats guardadas'); }}
                  className="w-full mt-3 py-3 rounded-xl font-bebas text-lg text-white active:scale-95 transition-all"
                  style={{ background: `linear-gradient(135deg, ${team.color}, ${team.color}bb)` }}>GUARDAR</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Config Tab ───────────────────────────────────────────────────────────────
function ConfigTab({ teams, setTeams, innings, setInnings, score, setScore, setCurrentInning, themeId, setThemeId, showToast }) {
  const [localTeams, setLocalTeams] = useState(teams);
  const [showReset, setShowReset] = useState(false);
  const [openPalette, setOpenPalette] = useState(null);
  const emojis = ['⚡','🦅','🐯','🦁','🔥','💀','🌪️','🦈','🐉','⭐','🏆','🥇','🤠','🗽','🧦','👼','🐘','🌊','💙','🌁','🍎','🐻','🐦','☠️','🍺','🐍','🏔️','🏹','🔔','🏖️','👑','🎯'];

  const saveTeams = () => { setTeams(localTeams); showToast('Configuración guardada'); };

  const handleReset = () => {
    setScore(DEFAULT_STATE.score); setCurrentInning(1);
    setTeams(prev => prev.map(t => ({ ...t, players: t.players.map(p => ({ ...p, ab:0, h:0, rbi:0, bb:0, k:0 })) })));
    setShowReset(false); showToast('Juego reiniciado');
  };

  const exportGame = () => {
    const t1 = Object.values(score).reduce((s, r) => s + (r[0]||0), 0);
    const t2 = Object.values(score).reduce((s, r) => s + (r[1]||0), 0);
    const row = ti => Array.from({ length: innings }, (_, i) => score[i+1]?.[ti] ?? 0).join(' | ');
    const ps  = t => t.players.map(p => `  #${p.number} ${p.name} (${p.pos}) — ${p.h}/${p.ab} AVG:${p.ab>0?(p.h/p.ab).toFixed(3):'.000'} RBI:${p.rbi}`).join('\n');
    const text = `⚾ SOFTBALL — RESULTADO FINAL\n${'─'.repeat(30)}\n${teams[0].emoji} ${teams[0].name}: ${t1}\n${teams[1].emoji} ${teams[1].name}: ${t2}\n${'─'.repeat(30)}\nINNINGS:\n  ${teams[0].name}: ${row(0)}\n  ${teams[1].name}: ${row(1)}\n${'─'.repeat(30)}\n${teams[0].name}:\n${ps(teams[0])}\n${teams[1].name}:\n${ps(teams[1])}`;
    if (navigator.share) navigator.share({ text });
    else navigator.clipboard.writeText(text).then(() => showToast('Copiado al portapapeles'));
  };

  const darkThemes  = APP_THEMES.filter(t => t.type === 'dark');
  const lightThemes = APP_THEMES.filter(t => t.type === 'light');

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-4 space-y-4 animate-slide-up pt-4">

      {/* ── TEMA ── */}
      <div className="glass rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Moon size={16} style={{ color: 'var(--accent)' }} />
          <p className="font-bebas text-xl tracking-wider text-white">TEMA</p>
        </div>

        {/* Dark themes */}
        <div className="flex items-center gap-2 mb-2">
          <Moon size={12} style={{ color: 'var(--t3)' }} />
          <p className="font-bebas text-sm tracking-widest" style={{ color: 'var(--t3)' }}>OSCURO</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {darkThemes.map(t => {
            const active = themeId === t.id;
            return (
              <button key={t.id}
                onClick={() => { setThemeId(t.id); applyTheme(t); showToast(`Tema ${t.name}`); }}
                className="relative rounded-2xl overflow-hidden active:scale-90 transition-all"
                style={{ height: 76, background: t.bg,
                  border: active ? `2px solid ${t.accent}` : '2px solid rgba(255,255,255,0.10)',
                  boxShadow: active ? `0 0 18px ${t.accentGlow}` : 'none' }}>
                {/* Accent strip */}
                <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: t.accent }} />
                <div className="flex flex-col items-center justify-center h-full pb-1 gap-0.5">
                  <span style={{ fontSize: 20 }}>{t.emoji}</span>
                  <span className="font-bebas text-sm text-white tracking-wide" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>{t.name}</span>
                </div>
                {active && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: t.accent }}>
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Light themes */}
        <div className="flex items-center gap-2 mb-2">
          <Sun size={12} style={{ color: 'var(--t3)' }} />
          <p className="font-bebas text-sm tracking-widest" style={{ color: 'var(--t3)' }}>CLARO</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {lightThemes.map(t => {
            const active = themeId === t.id;
            return (
              <button key={t.id}
                onClick={() => { setThemeId(t.id); applyTheme(t); showToast(`Tema ${t.name}`); }}
                className="relative rounded-2xl overflow-hidden active:scale-90 transition-all"
                style={{ height: 76, background: t.bg,
                  border: active ? `2px solid ${t.accent}` : '2px solid rgba(0,0,0,0.10)',
                  boxShadow: active ? `0 0 18px ${t.accentGlow}` : 'none' }}>
                <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: t.accent }} />
                <div className="flex flex-col items-center justify-center h-full pb-1 gap-0.5">
                  <span style={{ fontSize: 20 }}>{t.emoji}</span>
                  <span className="font-bebas text-sm tracking-wide" style={{ color: '#0f172a', textShadow: '0 1px 2px rgba(255,255,255,0.5)' }}>{t.name}</span>
                </div>
                {active && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: t.accent }}>
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ENTRADAS ── */}
      <div className="glass rounded-2xl p-4">
        <p className="font-bebas text-xl tracking-wider mb-3 text-white">NÚMERO DE ENTRADAS</p>
        <div className="flex gap-3">
          {[5,6,7,9].map(n => (
            <button key={n} onClick={() => { setInnings(n); showToast(`${n} entradas`); }}
              className="flex-1 py-4 rounded-xl font-bebas text-3xl active:scale-95 transition-all"
              style={innings === n
                ? { background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', color: 'white' }
                : { background: 'var(--surface)', color: 'var(--t3)', border: '1px solid var(--border)' }}>
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* ── EQUIPOS ── */}
      {localTeams.map((team, ti) => (
        <div key={team.id} className="glass rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: `${team.color}33`, border: `1px solid ${team.color}55` }}>
              {team.emoji}
            </div>
            <div>
              <p className="font-bebas text-xl tracking-wider leading-none text-white">{team.name || `EQUIPO ${ti+1}`}</p>
              <p className="font-dm text-xs mt-0.5" style={{ color: team.color }}>● Color activo</p>
            </div>
          </div>

          <input type="text" placeholder="Nombre del equipo"
            className="w-full glass rounded-xl px-4 py-3 font-dm placeholder-gray-500 outline-none mb-3 text-white"
            style={{ borderBottom: `2px solid ${team.color}55` }}
            value={team.name}
            onChange={e => setLocalTeams(prev => prev.map((t, i) => i === ti ? { ...t, name: e.target.value } : t))} />

          <p className="font-dm text-sm mb-2" style={{ color: 'var(--t2)' }}>Emoji del equipo</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {emojis.map(em => (
              <button key={em} onClick={() => setLocalTeams(prev => prev.map((t, i) => i === ti ? { ...t, emoji: em } : t))}
                className="text-xl w-10 h-10 rounded-xl active:scale-90 transition-all"
                style={team.emoji === em
                  ? { background: `${team.color}44`, outline: '2px solid white' }
                  : { background: 'var(--surface)', border: '1px solid var(--border)' }}>
                {em}
              </button>
            ))}
          </div>

          <button onClick={() => setOpenPalette(openPalette === ti ? null : ti)}
            className="w-full flex items-center justify-between mb-3">
            <p className="font-dm text-sm" style={{ color: 'var(--t2)' }}>Color del equipo (paleta MLB)</p>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md" style={{ background: team.color, border: '1px solid rgba(255,255,255,0.2)' }} />
              <ChevronDown size={14} className={`transition-transform ${openPalette === ti ? 'rotate-180' : ''}`} style={{ color: 'var(--t3)' }} />
            </div>
          </button>

          {openPalette === ti && (
            <div className="space-y-3 animate-slide-up">
              {Object.entries(MLB_COLORS).map(([group, colors]) => (
                <div key={group}>
                  <p className="font-bebas text-xs tracking-widest mb-1.5" style={{ color: 'var(--t4)' }}>{group}</p>
                  <div className="flex flex-wrap gap-2">
                    {colors.map(c => (
                      <button key={c} onClick={() => setLocalTeams(prev => prev.map((t, i) => i === ti ? { ...t, color: c } : t))}
                        className="w-9 h-9 rounded-xl active:scale-90 transition-all relative"
                        style={{ background: c, border: team.color === c ? '2px solid white' : '2px solid rgba(255,255,255,0.12)',
                          boxShadow: team.color === c ? `0 0 10px ${c}` : 'none' }}>
                        {team.color === c && <Check size={12} className="text-white absolute inset-0 m-auto" strokeWidth={3} />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <button onClick={saveTeams}
        className="w-full py-4 rounded-2xl font-bebas text-xl tracking-wider text-white active:scale-95 transition-all"
        style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', boxShadow: '0 4px 20px var(--accent-glow)' }}>
        GUARDAR CONFIGURACIÓN
      </button>

      <button onClick={exportGame}
        className="w-full py-4 rounded-2xl font-bebas text-xl tracking-wider glass active:scale-95 transition-all flex items-center justify-center gap-2"
        style={{ color: 'var(--t1)', border: '1px solid var(--border)' }}>
        <Share2 size={20} /> EXPORTAR / COMPARTIR
      </button>

      <button onClick={() => setShowReset(true)}
        className="w-full py-4 rounded-2xl font-bebas text-xl tracking-wider text-red-400 glass border border-red-500/20 active:scale-95 transition-all flex items-center justify-center gap-2">
        <RotateCcw size={20} /> REINICIAR JUEGO
      </button>

      {showReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-6">
          <div className="glass-dark rounded-3xl p-6 w-full max-w-sm animate-bounce-in">
            <AlertCircle size={32} className="text-red-400 mx-auto mb-3" />
            <h3 className="font-bebas text-2xl text-center mb-2 text-white">REINICIAR JUEGO</h3>
            <p className="font-dm text-sm text-center mb-6" style={{ color: 'var(--t2)' }}>Borrará puntajes y estadísticas.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowReset(false)} className="flex-1 py-4 rounded-2xl glass font-bebas text-xl active:scale-95" style={{ color: 'var(--t2)' }}>CANCELAR</button>
              <button onClick={handleReset} className="flex-1 py-4 rounded-2xl font-bebas text-xl text-white active:scale-95 bg-red-500">REINICIAR</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────
function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'lineup',     icon: Users,     label: 'Lineup' },
    { id: 'scoreboard', icon: Trophy,    label: 'Marcador' },
    { id: 'stats',      icon: BarChart2, label: 'Stats' },
    { id: 'config',     icon: Settings,  label: 'Config' },
  ];
  return (
    <div className="glass-dark border-t pb-safe" style={{ borderColor: 'var(--border)' }}>
      <div className="flex">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className="flex-1 flex flex-col items-center py-3 gap-1 transition-all"
            style={{ color: activeTab === id ? 'var(--accent)' : 'var(--t4)' }}>
            <Icon size={22} strokeWidth={activeTab === id ? 2.5 : 1.5} />
            <span className="font-dm text-xs font-medium">{label}</span>
            {activeTab === id && <div className="w-1 h-1 rounded-full" style={{ background: 'var(--accent)' }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState(() => {
    const s = loadState();
    applyTheme(getTheme(s.themeId));
    return s;
  });

  const { teams, score, innings, currentInning, themeId } = state;
  const [activeTab, setActiveTab] = useState('lineup');
  const [toast, setToast] = useState({ message: '', visible: false, type: 'success' });
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem('softball-state', JSON.stringify(state));
  }, [state]);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, visible: true, type });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500);
  }, []);

  const setTeams       = u => setState(p => ({ ...p, teams:         typeof u === 'function' ? u(p.teams)         : u }));
  const setScore       = u => setState(p => ({ ...p, score:         typeof u === 'function' ? u(p.score)         : u }));
  const setInnings     = n => setState(p => ({ ...p, innings: n }));
  const setCurrentInning = u => setState(p => ({ ...p, currentInning: typeof u === 'function' ? u(p.currentInning) : u }));
  const setThemeId     = id => setState(p => ({ ...p, themeId: id }));

  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden font-dm transition-colors duration-500"
      style={{ background: 'var(--bg)', paddingTop: 'env(safe-area-inset-top)' }}>
      <ScoreboardHeader teams={teams} score={score} innings={innings} currentInning={currentInning} />
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'lineup'     && <LineupTab     key="l"  teams={teams} setTeams={setTeams} showToast={showToast} />}
        {activeTab === 'scoreboard' && <ScoreboardTab key="s"  teams={teams} score={score} setScore={setScore}
          innings={innings} currentInning={currentInning} setCurrentInning={setCurrentInning} showToast={showToast} />}
        {activeTab === 'stats'      && <StatsTab      key="st" teams={teams} setTeams={setTeams} showToast={showToast} />}
        {activeTab === 'config'     && <ConfigTab     key="c"  teams={teams} setTeams={setTeams} innings={innings}
          setInnings={setInnings} score={score} setScore={setScore} setCurrentInning={setCurrentInning}
          themeId={themeId} setThemeId={setThemeId} showToast={showToast} />}
      </div>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <Toast message={toast.message} visible={toast.visible} type={toast.type} />
    </div>
  );
}
