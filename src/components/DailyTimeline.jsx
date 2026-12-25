import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const HOURS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM',
];

export default function DailyTimeline({ tasks, isCollapsed, onToggleCollapse, onOpenCalendar }) {
  const today = new Date();
  const dateLabel = today.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const todayId = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][today.getDay()];
  const scheduledTasks = tasks.filter((task) => task.day === todayId && task.startTime && task.endTime);

  return (
    <aside className={`timeline-panel ${isCollapsed ? 'is-collapsed' : ''}`}>
      <div className="section-header">
        {!isCollapsed && <span>Daily Schedule &amp; Time-Blocking</span>}
        <button
          type="button"
          className="panel-toggle"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expand Daily Schedule and Time-Blocking panel' : 'Collapse Daily Schedule and Time-Blocking panel'}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? 'Expand Daily Schedule and Time-Blocking panel' : 'Collapse Daily Schedule and Time-Blocking panel'}
        >
          {isCollapsed ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
        </button>
      </div>
      <div className="panel-content">
      <div className="timeline-sub">
        <button type="button" className="calendar-view-btn" onClick={onOpenCalendar}>
          <Calendar size={11} /> Calendar View
        </button>
        <span>Today · {dateLabel}</span>
      </div>

      <div className="timeline-grid">
        {HOURS.map((hour) => (
          <div key={hour} className="hour-row">
            <span>{hour}</span>
          </div>
        ))}

        {scheduledTasks.length === 0 ? (
          <div className="timeline-empty">No time blocks scheduled for today.</div>
        ) : (
          scheduledTasks.map((block) => (
            <div
              key={block.id}
              className={`time-block block-${block.color}`}
              style={{ top: `${block.top}px`, height: `${block.height}px` }}
            >
              <div className="block-time">{block.time}</div>
              <div className="block-title">{block.title}</div>
            </div>
          ))
        )}
      </div>
      </div>
    </aside>
  );
}

