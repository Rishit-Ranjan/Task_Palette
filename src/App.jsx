import { useState, useEffect, useRef } from 'react';
import TopBar from './components/TopBar';
import BacklogSidebar from './components/BacklogSidebar';
import WeeklyBoard from './components/WeeklyBoard';
import DailyTimeline from './components/DailyTimeline';
import NewTaskModal from './components/NewTaskModal';
import SimpleMode from './components/SimpleMode';
import AiPlanModal from './components/AiPlanModal';

const STORAGE_KEY = 'task_palette_tasks_v1';
const LEGACY_STORAGE_KEY = 'tempo_tasks_v1';
const SETTINGS_KEY = 'task_palette_settings_v1';
const LEGACY_SETTINGS_KEY = 'tempo_settings_v1';
const MODE_KEY = 'task_palette_mode_v1';
const SIDEBAR_MIN_WIDTH = 220;
const SIDEBAR_MAX_WIDTH = 420;
const withPinnedDefault = (task) => ({ pinned: false, ...task });
const sortPinnedFirst = (taskList) => [...taskList].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.map(withPinnedDefault) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('weekly');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiPlanOpen, setIsAiPlanOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [mode, setMode] = useState(() => localStorage.getItem(MODE_KEY) || 'planner');
  const [isBacklogCollapsed, setIsBacklogCollapsed] = useState(false);
  const [isTimelineCollapsed, setIsTimelineCollapsed] = useState(false);
  const [backlogWidth, setBacklogWidth] = useState(260);
  const resizeStartRef = useRef(null);
  const [settings, setSettings] = useState(() => JSON.parse(localStorage.getItem(SETTINGS_KEY) || localStorage.getItem(LEGACY_SETTINGS_KEY) || '{"font":"Inter","accent":"#282828","dark":false}'));
  const [shareStatus, setShareStatus] = useState('');
  const quickAddRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    document.documentElement.style.setProperty('--accent-color', settings.accent);
    document.documentElement.style.setProperty('--accent-dark', settings.dark ? '#ffffff' : settings.accent);
    document.documentElement.style.setProperty('--text-main', settings.dark ? '#ffffff' : settings.accent);
    document.documentElement.style.setProperty('--font-app', settings.font === 'Serif' ? 'Georgia, serif' : settings.font === 'Mono' ? 'ui-monospace, monospace' : 'Inter, sans-serif');
    document.documentElement.classList.toggle('dark-mode', settings.dark);
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(MODE_KEY, mode);
  }, [mode]);

  const handleAddTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      description: '',
      day: 'backlog',
      completed: false,
      tags: [],
      priority: 'medium',
      duration: '30m',
      subtasks: '0/1',
      pinned: false,
    };
    setTasks((prev) => [withPinnedDefault(newTask), ...prev]);
  };

  const openCreateTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const suggestTask = () => setIsAiPlanOpen(true);

  const handleCreatePlan = (plan) => {
    const plannedTasks = plan.map((task) => ({
      id: crypto.randomUUID(),
      title: task.title,
      description: '',
      day: 'backlog',
      completed: false,
      tags: task.tags || ['planning'],
      priority: task.priority || 'medium',
      duration: task.duration || 'none',
      subtasks: '0/1',
      pinned: false,
    }));
    setTasks((prev) => [...plannedTasks, ...prev]);
  };

  const handleShare = async () => {
    const summary = tasks.length
      ? tasks.map((task) => {
          const status = task.completed ? '[done]' : '[ ]';
          const details = [task.day !== 'backlog' ? task.day : null, task.duration, ...(task.tags || []).map((tag) => `#${tag}`)].filter(Boolean).join(' · ');
          return `${status} ${task.title}${details ? ` (${details})` : ''}`;
        }).join('\n')
      : 'No tasks yet.';
    const shareText = `Task Palette\n\n${summary}`;
    const copyToClipboard = async () => {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        return;
      }

      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      if (!copied) throw new Error('Clipboard copy failed');
    };

    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: 'Task Palette', text: shareText });
        setShareStatus('Shared');
      } else {
        await copyToClipboard();
        setShareStatus('Copied');
      }
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setShareStatus('Unable to share');
      }
    } finally {
      window.setTimeout(() => setShareStatus(''), 2200);
    }
  };

  const handleCreateTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleEditTask = (updatedTask) => {
    setTasks((prev) => prev.map((task) => (
      task.id === updatedTask.id
        ? { ...task, ...updatedTask }
        : task
    )));
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleTogglePinned = (id) => {
    setTasks((prev) => prev.map((task) => (
      task.id === id ? { ...task, pinned: !task.pinned } : task
    )));
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleMoveTask = (taskId, targetDay) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, day: targetDay } : t))
    );
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDropTask = (e, targetDay) => {
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;
    handleMoveTask(taskId, targetDay);
  };

  const clampBacklogWidth = (width) => Math.min(
    SIDEBAR_MAX_WIDTH,
    Math.max(SIDEBAR_MIN_WIDTH, width),
  );

  const handleSidebarResizeStart = (event) => {
    if (isBacklogCollapsed || event.pointerType === 'mouse' && event.button !== 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    resizeStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startWidth: backlogWidth,
    };
  };

  const handleSidebarResizeMove = (event) => {
    const start = resizeStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    setBacklogWidth(clampBacklogWidth(start.startWidth + event.clientX - start.startX));
  };

  const handleSidebarResizeEnd = (event) => {
    if (resizeStartRef.current?.pointerId === event.pointerId) {
      resizeStartRef.current = null;
    }
  };

  const handleSidebarResizeKeyDown = (event) => {
    if (isBacklogCollapsed) return;

    const step = event.shiftKey ? 40 : 16;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setBacklogWidth((width) => clampBacklogWidth(width + (event.key === 'ArrowRight' ? step : -step)));
    }
  };

  const q = searchQuery.toLowerCase().trim();
  const filteredTasks = sortPinnedFirst(q
    ? tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.tags || []).some((tag) => tag.includes(q.replace('#', '')))
      )
    : tasks);

  const backlogTasks = filteredTasks.filter((t) => t.day === 'backlog');

  return (
    <div className="app-shell">
      <TopBar
        tasks={tasks}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenNewTask={openCreateTask}
        onSuggest={suggestTask}
        onShare={handleShare}
        shareStatus={shareStatus}
        settings={settings}
        setSettings={setSettings}
        mode={mode}
        setMode={setMode}
      />
      {mode === 'simple' ? (
        <SimpleMode
          tasks={backlogTasks}
          onAddTask={handleAddTask}
          onOpenNewTask={openCreateTask}
          onToggle={handleToggle}
          onTogglePinned={handleTogglePinned}
          onDelete={handleDelete}
          onEditTask={openEditTask}
          onDragStart={handleDragStart}
          onSuggest={suggestTask}
          searchActive={Boolean(q)}
          inputRef={quickAddRef}
        />
      ) : <div
        className={`workspace ${isBacklogCollapsed ? 'backlog-collapsed' : ''} ${isTimelineCollapsed ? 'timeline-collapsed' : ''}`}
        style={{ '--backlog-width': `${backlogWidth}px` }}
      >
        <BacklogSidebar
          tasks={backlogTasks}
          onAddTask={handleAddTask}
          onToggle={handleToggle}
          onTogglePinned={handleTogglePinned}
          onDelete={handleDelete}
          onEditTask={openEditTask}
          onDragStart={handleDragStart}
          onDropTask={handleDropTask}
          inputRef={quickAddRef}
          onSuggest={suggestTask}
          isCollapsed={isBacklogCollapsed}
          onToggleCollapse={() => setIsBacklogCollapsed((collapsed) => !collapsed)}
          sidebarWidth={backlogWidth}
          minSidebarWidth={SIDEBAR_MIN_WIDTH}
          maxSidebarWidth={SIDEBAR_MAX_WIDTH}
          onResizeStart={handleSidebarResizeStart}
          onResizeMove={handleSidebarResizeMove}
          onResizeEnd={handleSidebarResizeEnd}
          onResizeKeyDown={handleSidebarResizeKeyDown}
        />
        <WeeklyBoard
          tasks={filteredTasks}
          searchActive={Boolean(q)}
          onAddTask={openCreateTask}
          onSuggest={suggestTask}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onToggle={handleToggle}
          onTogglePinned={handleTogglePinned}
          onDelete={handleDelete}
          onEditTask={openEditTask}
          onDragStart={handleDragStart}
          onDropTask={handleDropTask}
          onMoveTask={handleMoveTask}
        />
        <DailyTimeline
          tasks={tasks}
          isCollapsed={isTimelineCollapsed}
          onToggleCollapse={() => setIsTimelineCollapsed((collapsed) => !collapsed)}
          onOpenCalendar={() => setActiveTab('calendar')}
        />
      </div>}

      <NewTaskModal
        key={`${editingTask?.id || 'new'}-${isModalOpen}`}
        isOpen={isModalOpen}
        onClose={closeTaskModal}
        onCreate={handleCreateTask}
        onEdit={handleEditTask}
        task={editingTask}
        tasks={tasks}
      />
      <AiPlanModal
        isOpen={isAiPlanOpen}
        onClose={() => setIsAiPlanOpen(false)}
        onCreatePlan={handleCreatePlan}
      />
    </div>
  );
}
