const PRIORITY_LABELS = {
  high: '高',
  medium: '中',
  low: '低',
};

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        className="task-checkbox"
      />
      <div className="task-body" onClick={() => onEdit(task)}>
        <span className="task-title">{task.title}</span>
        <div className="task-meta">
          {task.time && <span className="task-time">{task.time}</span>}
          <span className={`task-priority tag-${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
        </div>
      </div>
      <button className="btn btn-delete" onClick={() => onDelete(task.id)} title="删除">×</button>
    </div>
  );
}
