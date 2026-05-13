import dayjs from 'dayjs';
import TaskItem from './TaskItem';

export default function TaskList({ selectedDate, tasks, onToggle, onEdit, onDelete, onAdd }) {
  const dateStr = selectedDate.format('YYYY-MM-DD');
  const dayTasks = tasks
    .filter((t) => t.date === dateStr)
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const pOrder = { high: 0, medium: 1, low: 2 };
      if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
      if (a.time && b.time) return a.time.localeCompare(b.time);
      return 0;
    });

  const completedCount = dayTasks.filter((t) => t.completed).length;

  return (
    <div className="task-list-panel">
      <div className="task-list-header">
        <h3>{selectedDate.format('M月D日 ddd')}</h3>
        <button className="btn btn-add" onClick={onAdd}>+ 添加任务</button>
      </div>
      {dayTasks.length > 0 && (
        <div className="task-progress">
          {completedCount}/{dayTasks.length} 已完成
        </div>
      )}
      <div className="task-list">
        {dayTasks.length === 0 ? (
          <p className="task-empty">暂无任务</p>
        ) : (
          dayTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
