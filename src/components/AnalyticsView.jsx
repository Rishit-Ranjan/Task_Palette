import { getWeekDays } from '../data/initialData';

export default function AnalyticsView({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const backlogCount = tasks.filter((t) => t.day === 'backlog').length;
  const highPriorityPending = tasks.filter(
    (t) => t.priority === 'high' && !t.completed
  ).length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;
  const days = getWeekDays();

  const dailyStats = days.map((d) => {
    const dayTasks = tasks.filter((t) => t.day === d.id);
    const done = dayTasks.filter((t) => t.completed).length;
    const pct = dayTasks.length ? Math.round((done / dayTasks.length) * 100) : 0;
    return { name: d.label.split(',')[0], total: dayTasks.length, done, pct };
  });

  const tagCounts = {};
  tasks.forEach((t) => {
    (t.tags || []).forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h2 className="view-title">Weekly Analytics</h2>
          <p className="view-sub">Live overview of your tasks, completion rate, and workload.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completion Rate</div>
          <div className="stat-value">{completionRate}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Unscheduled</div>
          <div className="stat-value">{backlogCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">High Priority Open</div>
          <div className="stat-value">{highPriorityPending}</div>
        </div>
      </div>

      <div className="analytics-panels">
        <div className="analytics-card">
          <h3>Daily Completion</h3>
          <div className="bar-list">
            {dailyStats.map((d) => (
              <div key={d.name} className="bar-row">
                <span className="bar-label">{d.name}</span>
                <div className="progress-track bar-track">
                  <div className="progress-fill" style={{ width: `${d.pct}%` }} />
                </div>
                <span className="bar-meta">{d.done}/{d.total}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <h3>Tasks by Tag</h3>
          <div className="bar-list">
            {Object.entries(tagCounts).map(([tag, count]) => {
              const pct = total ? Math.round((count / total) * 100) : 0;
              return (
                <div key={tag} className="bar-row">
                  <span className={`tag tag-${tag}`}>#{tag}</span>
                  <div className="progress-track bar-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="bar-meta">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
