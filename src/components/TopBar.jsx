import { useState } from 'react';
import { Search, Plus, TrendingUp, Sparkles, Palette, X, LayoutList, CalendarDays, Share2, Bell, CheckCircle2, ListTodo } from 'lucide-react';

export default function TopBar({ searchQuery, setSearchQuery, onOpenNewTask, onSuggest, onShare, shareStatus, settings, setSettings, mode, setMode, tasks }) {
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const backlogCount = tasks.filter((task) => task.day === 'backlog' && !task.completed).length;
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
        {mode !== 'simple' && <button className="btn-secondary ai-btn" onClick={onSuggest}><Sparkles size={14} /> Suggest with AI</button>}
        <button className="btn-secondary share-btn" onClick={onShare} title="Share task list"><Share2 size={14} /> Share{shareStatus && <span className="share-status">{shareStatus}</span>}</button>
        <button className="btn-primary" onClick={onOpenNewTask}>
          <Plus size={15} />
          New Task
        </button>
        <button type="button" className={`icon-btn notification-trigger ${notificationsOpen ? 'active' : ''}`} aria-label="Notifications" aria-expanded={notificationsOpen} title="Notifications" onClick={() => setNotificationsOpen((isOpen) => !isOpen)}>
          <Bell size={16} />
        </button>
        {notificationsOpen && <div className="notifications-popover">
          <div className="notifications-heading">
            <span>Notifications</span>
            <button type="button" className="icon-btn" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X size={15} /></button>
          </div>
          {tasks.length === 0 ? (
            <div className="notification-empty">
              <Bell size={18} />
              <strong>You're all caught up</strong>
              <span>Add a task to start receiving updates.</span>
            </div>
          ) : (
            <div className="notification-list">
              <div className="notification-item"><ListTodo size={15} /><span><strong>{pendingCount}</strong> open {pendingCount === 1 ? 'task' : 'tasks'} in your workspace.</span></div>
              {backlogCount > 0 && <div className="notification-item"><Bell size={15} /><span><strong>{backlogCount}</strong> {backlogCount === 1 ? 'task is' : 'tasks are'} waiting in your backlog.</span></div>}
              {completedCount > 0 && <div className="notification-item"><CheckCircle2 size={15} /><span><strong>{completedCount}</strong> {completedCount === 1 ? 'task is' : 'tasks are'} completed.</span></div>}
            </div>
          )}
        </div>}
        <button className="icon-btn settings-trigger" aria-label="Appearance settings" onClick={() => setOpen(!open)}><Palette size={17} /></button>
        {open && <div className="settings-popover">
          <div className="settings-heading"><span>Appearance</span><button className="icon-btn" onClick={() => setOpen(false)}><X size={15} /></button></div>
          <label>Font Family<select value={settings.font} onChange={(e) => setSettings({ ...settings, font: e.target.value })}><option>Inter</option><option>Serif</option><option>Mono</option></select></label>
          <label>Text Color<div className="accent-swatches">{['#282828', '#7b5cff', '#2c6a87', '#b45b48'].map((color) => <button key={color} aria-label={`Set text color to ${color}`} className={settings.accent === color ? 'selected' : ''} style={{ background: settings.dark && color === '#282828' ? '#ffffff' : color }} onClick={() => setSettings({ ...settings, accent: color })} />)}</div></label>
          <label className="toggle-row">Dark Mode<input type="checkbox" checked={settings.dark} onChange={(e) => setSettings({ ...settings, dark: e.target.checked })} /></label>
        </div>}
      </div>
    </header>
  );
}
