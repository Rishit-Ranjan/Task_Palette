import { useState } from 'react';
import { CalendarDays, LayoutList, BarChart2, Calendar } from 'lucide-react';
import TaskCard from './TaskCard';
import BacklogView from './BacklogView';
import AnalyticsView from './AnalyticsView';
import { getWeekDays } from '../data/initialData';

export default function WeeklyBoard({
  tasks,
  searchActive,
  onAddTask,
  onSuggest,
  activeTab,
  setActiveTab,
  onToggle,
  onTogglePinned,
  onDelete,
  onEditTask,
  onDragStart,
  onDropTask,
  onMoveTask,
}) {
  const [dragOverDay, setDragOverDay] = useState(null);
  const days = getWeekDays();

  return (
    <main className="board-area">
      <div className="subnav-tabs">
        <button
          className={`tab-btn ${activeTab === 'weekly' ? 'active' : ''}`}
          onClick={() => setActiveTab('weekly')}
        >
          <CalendarDays size={14} /> Weekly Planner
        </button>
        <button className={`tab-btn ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}><Calendar size={14} /> Calendar</button>
        <button
          className={`tab-btn ${activeTab === 'backlog' ? 'active' : ''}`}
          onClick={() => setActiveTab('backlog')}
        >
          <LayoutList size={14} /> All Tasks
        </button>
        <button
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart2 size={14} /> Analytics
        </button>
      </div>

      {activeTab === 'weekly' && (
        <>
          <div className="board-title">Weekly Schedule ({days[0].shortLabel} - {days[days.length - 1].shortLabel})</div>
          {tasks.length === 0 ? (
            <div className="planner-empty empty-state">
              <div className="empty-icon"><LayoutList size={26} /></div>
              <strong>Your planner is empty</strong>
              <span>Add a task to start shaping your week.</span>
            </div>
          ) : <div className="days-grid">
            {days.map((day) => {
              const dayTasks = tasks.filter((t) => t.day === day.id);
              const doneCount = dayTasks.filter((t) => t.completed).length;
              const pct = dayTasks.length ? Math.round((doneCount / dayTasks.length) * 100) : 0;

              return (
                <section
                  key={day.id}
                  className={`day-column ${dragOverDay === day.id ? 'drag-over' : ''}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverDay(day.id);
                  }}
                  onDragLeave={() => setDragOverDay(null)}
                  onDrop={(e) => {
                    setDragOverDay(null);
                    onDropTask(e, day.id);
                  }}
                >
                  <div className="day-header">
                    <div className="day-name">{day.label}</div>
                    <div className="day-stats">
                      <span>{doneCount}/{dayTasks.length} completed</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <div className="task-list">
                    {dayTasks.map((task) => (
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
                </section>
              );
            })}
          </div>}
        </>
      )}

      {activeTab === 'backlog' && (
        <BacklogView
          tasks={tasks}
          searchActive={searchActive}
          onAddTask={onAddTask}
          onSuggest={onSuggest}
          onToggle={onToggle}
          onTogglePinned={onTogglePinned}
          onDelete={onDelete}
          onMoveTask={onMoveTask}
        />
      )}

      {activeTab === 'analytics' && <AnalyticsView tasks={tasks} />}
      {activeTab === 'calendar' && <CalendarSummary tasks={tasks} />}
    </main>
  );
}

function CalendarSummary({ tasks }) {
  const scheduledTasks = tasks.filter((task) => task.day !== 'backlog');
  const days = getWeekDays();

  return (
    <div className="calendar-summary view-container">
      <div className="view-header">
        <div>
          <h2 className="view-title">This week</h2>
          <p className="view-sub">Scheduled tasks across the current week.</p>
        </div>
        <Calendar size={18} />
      </div>
      {scheduledTasks.length === 0 ? (
        <div className="empty-state calendar-empty"><Calendar size={28} /><strong>No tasks scheduled</strong><span>Assign a task to a weekday to see it here.</span></div>
      ) : (
        <div className="calendar-week-list">
          {days.map((day) => {
            const dayTasks = scheduledTasks.filter((task) => task.day === day.id);
            return <div key={day.id} className="calendar-day-row"><div className="calendar-day-label"><strong>{day.shortLabel}</strong><span>{day.label.split(', ').slice(1).join(', ')}</span></div><div className="calendar-day-tasks">{dayTasks.length ? dayTasks.map((task) => <span key={task.id} className={`calendar-task ${task.completed ? 'completed' : ''}`}>{task.title}</span>) : <span className="calendar-no-tasks">No tasks</span>}</div></div>;
          })}
        </div>
      )}
    </div>
  );
}
