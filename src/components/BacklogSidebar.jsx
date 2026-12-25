import { useState } from 'react';
import { Plus, Inbox, Flame, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import TaskCard from './TaskCard';

export default function BacklogSidebar({
  tasks,
  onAddTask,
  onToggle,
  onTogglePinned,
  onDelete,
  onEditTask,
  onDragStart,
  onDropTask,
  inputRef,
  onSuggest,
  isCollapsed,
  onToggleCollapse,
  sidebarWidth,
  minSidebarWidth,
  maxSidebarWidth,
  onResizeStart,
  onResizeMove,
  onResizeEnd,
  onResizeKeyDown,
}) {
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask(title.trim());
    setTitle('');
  };

  const visibleTasks = filter === 'high'
    ? tasks.filter((t) => t.priority === 'high')
    : tasks;

  return (
    <aside
      className={`backlog-sidebar ${isCollapsed ? 'is-collapsed' : ''}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDropTask(e, 'backlog')}
    >
      <div className="section-header">
        {!isCollapsed && (
          <>
            <span>All Tasks</span>
            <span className="count-pill">{tasks.length}</span>
          </>
        )}
        <button
          type="button"
          className="panel-toggle"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expand All Tasks panel' : 'Collapse All Tasks panel'}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? 'Expand All Tasks panel' : 'Collapse All Tasks panel'}
        >
          {isCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      <div className="panel-content">
      <form className="quick-add" onSubmit={handleSubmit}>
        <Plus size={14} color="#78746c" />
        <input
          ref={inputRef}
          type="text"
          aria-label="Add a task"
          placeholder="+ Quick Add"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </form>
      <button className="ai-suggest-link" onClick={onSuggest}><Sparkles size={13} /> Suggest with AI</button>

      <div className="backlog-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          <Inbox size={12} /> Inbox
        </button>
        <button
          className={`filter-btn ${filter === 'high' ? 'active' : ''}`}
          onClick={() => setFilter('high')}
        >
          <Flame size={12} /> High Priority
        </button>
      </div>

      <div className="task-list">
        {visibleTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onTogglePinned={onTogglePinned}
            onDelete={onDelete}
            onEditTask={onEditTask}
            onDragStart={onDragStart}
          />
        ))}
      </div>
      </div>
      {!isCollapsed && (
        <div
          className="sidebar-resize-handle"
          role="separator"
          tabIndex={0}
          aria-label="Resize All Tasks sidebar"
          aria-orientation="vertical"
          aria-valuemin={minSidebarWidth}
          aria-valuemax={maxSidebarWidth}
          aria-valuenow={sidebarWidth}
          title="Drag to resize All Tasks sidebar"
          onPointerDown={onResizeStart}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeEnd}
          onPointerCancel={onResizeEnd}
          onLostPointerCapture={onResizeEnd}
          onKeyDown={onResizeKeyDown}
        />
      )}
    </aside>
  );
}
