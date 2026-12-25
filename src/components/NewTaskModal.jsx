import { useState } from 'react';
import { X } from 'lucide-react';
import { getWeekDays } from '../data/initialData';

const presetDurations = ['none', '15m', '30m', '45m', '1h', '1h 30m', '2h'];

export default function NewTaskModal({ isOpen, onClose, onCreate, onEdit, task, tasks }) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [day, setDay] = useState(task?.day || 'backlog');
  const [priority, setPriority] = useState(task?.priority || 'medium');
  const initialDuration = task?.duration || '45m';
  const [duration, setDuration] = useState(presetDurations.includes(initialDuration) ? initialDuration : 'custom');
  const [customDuration, setCustomDuration] = useState(presetDurations.includes(initialDuration) ? '' : initialDuration);
  const [selectedTags, setSelectedTags] = useState(task?.tags || []);
  const days = getWeekDays();
  const availableTags = [...new Set(tasks.flatMap((task) => task.tags || []))].sort();

  if (!isOpen) return null;

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const values = {
      title: title.trim(),
      description: description.trim(),
      day,
      tags: selectedTags,
      priority,
      duration: duration === 'custom' ? customDuration.trim() || 'none' : duration,
    };

    if (task) {
      onEdit({ id: task.id, ...values });
    } else {
      onCreate({
        id: crypto.randomUUID(),
        ...values,
        completed: false,
        subtasks: '0/1',
      });
    }
    setTitle('');
    setDescription('');
    setDay('backlog');
    setPriority('medium');
    setDuration('45m');
    setCustomDuration('');
    setSelectedTags([]);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{task ? 'Edit Task' : 'Create New Task'}</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Task Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              required
            />
          </label>

          <label className="form-field">
            <span>Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Assign To</span>
              <select value={day} onChange={(e) => setDay(e.target.value)}>
                <option value="backlog">Unscheduled</option>
                {days.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Priority</span>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="form-field">
              <span>Duration</span>
              <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                <option value="none">None</option>
                <option value="15m">15m</option>
                <option value="30m">30m</option>
                <option value="45m">45m</option>
                <option value="1h">1h</option>
                <option value="1h 30m">1h 30m</option>
                <option value="2h">2h</option>
                <option value="custom">Custom</option>
              </select>
            </label>
          </div>

          {duration === 'custom' && (
            <label className="form-field custom-duration-field">
              <span>Custom Duration</span>
              <input
                type="text"
                value={customDuration}
                onChange={(e) => setCustomDuration(e.target.value)}
                placeholder="e.g. 2h 15m"
                aria-label="Custom task duration"
              />
            </label>
          )}

          <div className="form-field">
            <span>Tags</span>
            <div className="tag-picker">
              {availableTags.length ? availableTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={`tag tag-${tag} tag-toggle ${
                    selectedTags.includes(tag) ? 'selected' : ''
                  }`}
                  onClick={() => toggleTag(tag)}
                >
                  #{tag}
                </button>
              )) : <span className="form-hint">Tags will appear here after you create one.</span>}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {task ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
