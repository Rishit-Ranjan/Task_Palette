import { useState } from 'react';
import { Filter, Plus, Sparkles, Star, Inbox } from 'lucide-react';
import { getWeekDays } from '../data/initialData';

export default function BacklogView({ tasks, searchActive, onAddTask, onSuggest, onToggle, onTogglePinned, onDelete, onMoveTask }) {
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const days = getWeekDays();

  const backlogTasks = tasks.filter((t) => t.day === 'backlog');
  const availableTags = [...new Set(tasks.flatMap((task) => task.tags || []))].sort();
  const filtered = backlogTasks.filter((t) => {
    const matchPrio = priorityFilter === 'all' || t.priority === priorityFilter;
    const matchTag = tagFilter === 'all' || (t.tags || []).includes(tagFilter);
    return matchPrio && matchTag && (showCompleted || !t.completed);
  }).sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  const hasActiveFilter = searchActive || priorityFilter !== 'all' || tagFilter !== 'all' || !showCompleted;
  const showWelcome = filtered.length === 0 && backlogTasks.length === 0 && !hasActiveFilter;

  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h2 className="view-title">All Tasks ({backlogTasks.length})</h2>
          <p className="view-sub">Unscheduled tasks ready to plan.</p>
        </div>
        <div className="view-controls">
          <button className={`filter-btn filter-menu-trigger ${filtersOpen ? 'active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}><Filter size={14} /> Filters</button>
          {filtersOpen && <div className="filter-menu"><label>Priority<select className="select-sm" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}><option value="all">All Priorities</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label><label className="toggle-row">Show Completed<input type="checkbox" checked={showCompleted} onChange={(e) => setShowCompleted(e.target.checked)} /></label></div>}
          <select
            className="select-sm"
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          >
            <option value="all">All Tags</option>
            {availableTags.map((tag) => <option key={tag} value={tag}>#{tag}</option>)}
          </select>
        </div>
      </div>

      <div className="backlog-table">
        {filtered.length === 0 ? showWelcome ? (
          <div className="empty-state context-empty-state">
            <div className="empty-icon"><Inbox size={28} /></div>
            <strong>Your task list is ready</strong>
            <span>Add a task to get started, or let AI suggest one for you.</span>
            <div className="empty-actions">
              <button type="button" className="btn-primary" onClick={onAddTask}><Plus size={14} /> Add Task</button>
              <button type="button" className="btn-secondary ai-btn" onClick={onSuggest}><Sparkles size={14} /> Suggest with AI</button>
            </div>
          </div>
        ) : (
          <div className="empty-state">No tasks match your current search or filters.</div>
        ) : (
          filtered.map((task) => (
            <div key={task.id} className={`backlog-row ${task.completed ? 'completed' : ''}`}>
              <label className="row-main">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                />
                <span className="task-title">{task.title}</span>
              </label>

              <button
                className={`pin-btn row-pin-btn ${task.pinned ? 'active' : ''}`}
                onClick={() => onTogglePinned(task.id)}
                title={task.pinned ? 'Unpin task' : 'Pin task'}
                aria-label={`${task.pinned ? 'Unpin' : 'Pin'} ${task.title}`}
                aria-pressed={Boolean(task.pinned)}
              >
                <Star size={14} fill={task.pinned ? 'currentColor' : 'none'} />
              </button>

              <div className="tags-row">
                {(task.tags || []).map((tag) => (
                  <span key={tag} className={`tag tag-${tag}`}>#{tag}</span>
                ))}
              </div>

              <span className={`priority-dot prio-${task.priority}`} title={task.priority} />
              <span className="row-duration">{task.duration}</span>

              <select
                className="select-sm"
                value={task.day}
                onChange={(e) => onMoveTask(task.id, e.target.value)}
              >
                <option value="backlog">Move to...</option>
                {days.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label.split(',')[0]}
                  </option>
                ))}
              </select>

              <button className="delete-link" onClick={() => onDelete(task.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

