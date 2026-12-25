import { Clock, Users, Trash2, Pencil, Star } from 'lucide-react';

export default function TaskCard({ task, onToggle, onTogglePinned, onDelete, onEditTask, onDragStart }) {
  return (
    <div
      className={`task-card ${task.completed ? 'completed' : ''} ${task.pinned ? 'pinned' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
    >
      <div className="task-top">
        <label className="task-check-wrap">
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span className="task-title">{task.title}</span>
          {task.description?.trim() && (
            <span className="task-description">{task.description.trim()}</span>
          )}
        </label>
        <div className="task-actions">
          <button
            className={`pin-btn ${task.pinned ? 'active' : ''}`}
            onClick={() => onTogglePinned(task.id)}
            title={task.pinned ? 'Unpin task' : 'Pin task'}
            aria-label={`${task.pinned ? 'Unpin' : 'Pin'} ${task.title}`}
            aria-pressed={Boolean(task.pinned)}
          >
            <Star size={13} fill={task.pinned ? 'currentColor' : 'none'} />
          </button>
          <button
            className="edit-btn"
            onClick={() => onEditTask(task)}
            title="Edit task"
            aria-label={`Edit ${task.title}`}
          >
            <Pencil size={13} />
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(task.id)}
            title="Delete task"
            aria-label={`Delete ${task.title}`}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {task.day !== 'backlog' && (
        <div className="task-meta">
          <span><Users size={11} /> {task.subtasks}</span>
          <span><Clock size={11} /> {task.duration}</span>
        </div>
      )}

      <div className="task-footer">
        <div className="tags-row">
          {(task.tags || []).map((tag) => (
            <span key={tag} className={`tag tag-${tag}`}>
              #{tag}
            </span>
          ))}
        </div>
        <span className={`priority-dot prio-${task.priority}`} title={`${task.priority} priority`} />
      </div>
    </div>
  );
}
