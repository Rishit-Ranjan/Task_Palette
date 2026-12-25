import { useState } from 'react';
import { Filter, Plus, Sparkles } from 'lucide-react';
import TaskCard from './TaskCard';

export default function SimpleMode({ tasks, onAddTask, onOpenNewTask, onToggle, onTogglePinned, onDelete, onEditTask, onDragStart, onSuggest, searchActive, inputRef }) {
  const [title, setTitle] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);
  const availableTags = [...new Set(tasks.flatMap((task) => task.tags || []))].sort();
  const filteredTasks = tasks.filter((task) => (
    (priorityFilter === 'all' || task.priority === priorityFilter) &&
    (tagFilter === 'all' || (task.tags || []).includes(tagFilter)) &&
    (showCompleted || !task.completed)
  ));
  const hasActiveFilter = searchActive || priorityFilter !== 'all' || tagFilter !== 'all' || !showCompleted;
  const showWelcome = filteredTasks.length === 0 && tasks.length === 0 && !hasActiveFilter;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAddTask(title.trim());
    setTitle('');
  };

  return (
    <main className="simple-mode">
      <div className="simple-content">
        <div className="simple-header">
          <div>
            <p className="eyebrow">Simple mode</p>
            <h1>All Tasks <span>{tasks.length}</span></h1>
            <p className="view-sub">Unscheduled tasks ready to plan.</p>
          </div>
          <button className="btn-secondary ai-btn" onClick={onSuggest}><Sparkles size={14} /> AI Suggest</button>
        </div>
        <form className="simple-quick-add" onSubmit={handleSubmit}>
          <Plus size={16} color="#78746c" />
          <input ref={inputRef} value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Add a task to your task list" placeholder="+ Quick Add" />
          <button className="btn-primary" type="submit">Add task</button>
        </form>
        <div className="simple-filters" aria-label="Task list filters">
          <span className="filter-label"><Filter size={14} /> Filter</span>
          <select className="select-sm" value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)} aria-label="Filter by priority"><option value="all">All priorities</option><option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option></select>
          <select className="select-sm" value={tagFilter} onChange={(event) => setTagFilter(event.target.value)} aria-label="Filter by tag"><option value="all">All tags</option>{availableTags.map((tag) => <option key={tag} value={tag}>#{tag}</option>)}</select>
          <label className="simple-completed-toggle"><input type="checkbox" checked={showCompleted} onChange={(event) => setShowCompleted(event.target.checked)} /> Show completed</label>
          <span className="simple-result-count">{filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}</span>
        </div>
        <div className="simple-task-list">
          {filteredTasks.length === 0 ? showWelcome ? (
            <div className="empty-state context-empty-state">
              <div className="empty-icon"><InboxIcon /></div>
              <strong>Your task list is ready</strong>
              <span>Add a task to get started, or let AI suggest one for you.</span>
              <div className="empty-actions">
                <button type="button" className="btn-primary" onClick={onOpenNewTask}><Plus size={14} /> Add Task</button>
                <button type="button" className="btn-secondary ai-btn" onClick={onSuggest}><Sparkles size={14} /> Suggest with AI</button>
              </div>
            </div>
          ) : <div className="empty-state">No tasks match your current search or filters.</div> : [...filteredTasks].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))).map((task) => <TaskCard key={task.id} task={task} onToggle={onToggle} onTogglePinned={onTogglePinned} onDelete={onDelete} onEditTask={onEditTask} onDragStart={onDragStart} />)}
        </div>
      </div>
    </main>
  );
}

function InboxIcon() {
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M4 14h4l2 2h4l2-2h4" /></svg>;
}
