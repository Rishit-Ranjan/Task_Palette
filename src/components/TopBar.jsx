import { useState } from 'react';
import { Search, Plus, TrendingUp, Sparkles, Palette, X, LayoutList, CalendarDays, Share2, Bell } from 'lucide-react';

export default function TopBar({ searchQuery, setSearchQuery, onOpenNewTask, onSuggest, onShare, shareStatus, settings, setSettings, mode, setMode }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">
          <TrendingUp size={16} />
        </div>
        <div>
          <div className="brand-title">Task Palette</div>
          <div className="brand-sub">Your focused workflow</div>
        </div>
      </div>

      <div className="search-box">
        <Search size={15} color="#78746c" />
        <input
          type="text"
          aria-label="Search tasks or tags"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="topbar-actions">
        <div className="mode-toggle" aria-label="Choose workspace mode">
          <button className={mode === 'simple' ? 'active' : ''} onClick={() => setMode('simple')} aria-pressed={mode === 'simple'}><LayoutList size={13} /> Simple</button>
          <button className={mode === 'planner' ? 'active' : ''} onClick={() => setMode('planner')} aria-pressed={mode === 'planner'}><CalendarDays size={13} /> Planner</button>
        </div>
        <button className="btn-secondary ai-btn" onClick={onSuggest}><Sparkles size={14} /> Suggest with AI</button>
        <button className="btn-secondary share-btn" onClick={onShare} title="Share task list"><Share2 size={14} /> Share{shareStatus && <span className="share-status">{shareStatus}</span>}</button>
        <button className="btn-primary" onClick={onOpenNewTask}>
          <Plus size={15} />
          New Task
        </button>
        <button type="button" className="icon-btn notification-trigger" aria-label="Notifications" title="Notifications">
          <Bell size={16} />
        </button>
        <button className="icon-btn settings-trigger" aria-label="Appearance settings" onClick={() => setOpen(!open)}><Palette size={17} /></button>
        {open && <div className="settings-popover">
          <div className="settings-heading"><span>Appearance</span><button className="icon-btn" onClick={() => setOpen(false)}><X size={15} /></button></div>
          <label>Font Family<select value={settings.font} onChange={(e) => setSettings({ ...settings, font: e.target.value })}><option>Inter</option><option>Serif</option><option>Mono</option></select></label>
          <label>Text Color<div className="accent-swatches">{['#282828', '#7b5cff', '#2c6a87', '#b45b48'].map((color) => <button key={color} aria-label={`Set text color to ${color}`} className={settings.accent === color ? 'selected' : ''} style={{ background: color }} onClick={() => setSettings({ ...settings, accent: color })} />)}</div></label>
          <label className="toggle-row">Dark Mode<input type="checkbox" checked={settings.dark} onChange={(e) => setSettings({ ...settings, dark: e.target.checked })} /></label>
        </div>}
      </div>
    </header>
  );
}
