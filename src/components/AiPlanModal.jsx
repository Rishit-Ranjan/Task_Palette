import { useEffect, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';

const createBirthdayPlan = () => [
  { title: 'Choose a date and guest list', priority: 'high', duration: '30m', tags: ['birthday'] },
  { title: 'Set a budget and choose a venue', priority: 'high', duration: '1h', tags: ['birthday'] },
  { title: 'Send invitations', priority: 'medium', duration: '30m', tags: ['birthday'] },
  { title: 'Plan the food, drinks, and cake', priority: 'medium', duration: '1h', tags: ['birthday'] },
  { title: 'Buy decorations and supplies', priority: 'low', duration: '1h 30m', tags: ['birthday'] },
  { title: 'Confirm final details with guests', priority: 'medium', duration: '30m', tags: ['birthday'] },
];

const createPlan = (prompt) => {
  const normalizedPrompt = prompt.toLowerCase();
  if (normalizedPrompt.includes('birthday') || normalizedPrompt.includes('party')) {
    return createBirthdayPlan();
  }

  if (normalizedPrompt.includes('trip') || normalizedPrompt.includes('travel') || normalizedPrompt.includes('vacation')) {
    return [
      { title: 'Choose dates and destination', priority: 'high', duration: '30m', tags: ['travel'] },
      { title: 'Set a budget and book transport', priority: 'high', duration: '1h', tags: ['travel'] },
      { title: 'Book accommodation', priority: 'high', duration: '30m', tags: ['travel'] },
      { title: 'Plan the itinerary and activities', priority: 'medium', duration: '1h 30m', tags: ['travel'] },
      { title: 'Pack and prepare travel documents', priority: 'medium', duration: '1h', tags: ['travel'] },
    ];
  }

  if (normalizedPrompt.includes('launch') || normalizedPrompt.includes('project')) {
    return [
      { title: 'Define the goal and success criteria', priority: 'high', duration: '1h', tags: ['planning'] },
      { title: 'Break the work into milestones', priority: 'high', duration: '1h', tags: ['planning'] },
      { title: 'Assign owners and deadlines', priority: 'medium', duration: '30m', tags: ['planning'] },
      { title: 'Review progress and remove blockers', priority: 'medium', duration: '30m', tags: ['planning'] },
      { title: 'Prepare the final launch checklist', priority: 'high', duration: '1h', tags: ['planning'] },
    ];
  }

  return [
    { title: `Define the goal for: ${prompt.trim()}`, priority: 'high', duration: '30m', tags: ['planning'] },
    { title: `Gather the information needed for: ${prompt.trim()}`, priority: 'medium', duration: '1h', tags: ['planning'] },
    { title: `Complete the main work for: ${prompt.trim()}`, priority: 'medium', duration: '1h 30m', tags: ['planning'] },
    { title: `Review and finish: ${prompt.trim()}`, priority: 'low', duration: '30m', tags: ['planning'] },
  ];
};

export default function AiPlanModal({ isOpen, onClose, onCreatePlan }) {
  const [prompt, setPrompt] = useState('');
  const [plan, setPlan] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setPrompt('');
      setPlan([]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleGenerate = (event) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    setPlan(createPlan(prompt));
  };

  const handleAddPlan = () => {
    onCreatePlan(plan);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card ai-plan-modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3><Sparkles size={16} /> Plan with AI</h3>
            <p className="form-hint">Describe a goal and get a practical task breakdown.</p>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close AI planner"><X size={16} /></button>
        </div>

        <form className="ai-plan-form" onSubmit={handleGenerate}>
          <label className="form-field">
            <span>What would you like to plan?</span>
            <input
              type="text"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="e.g. Plan a birthday party"
              autoFocus
            />
          </label>
          <button type="submit" className="btn-primary" disabled={!prompt.trim()}><Sparkles size={14} /> Generate plan</button>
        </form>

        {plan.length > 0 && (
          <div className="ai-plan-results">
            <div className="ai-plan-results-heading"><strong>Suggested plan</strong><span>{plan.length} tasks</span></div>
            <div className="ai-plan-task-list">
              {plan.map((task) => (
                <div className="ai-plan-task" key={task.title}>
                  <Check size={14} />
                  <span>{task.title}</span>
                  <small>{task.duration}</small>
                </div>
              ))}
            </div>
            <button type="button" className="btn-primary ai-plan-add" onClick={handleAddPlan}>Add all tasks to backlog</button>
          </div>
        )}
      </div>
    </div>
  );
}
