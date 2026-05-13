import { useState, useEffect } from 'react';
import dayjs from 'dayjs';

const defaultTask = {
  id: '',
  title: '',
  date: dayjs().format('YYYY-MM-DD'),
  time: '',
  completed: false,
  priority: 'medium',
  description: '',
};

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState(defaultTask);

  useEffect(() => {
    if (task) {
      setForm({
        id: task.id || '',
        title: task.title || '',
        date: task.date || dayjs().format('YYYY-MM-DD'),
        time: task.time || '',
        completed: task.completed || false,
        priority: task.priority || 'medium',
        description: task.description || '',
      });
    } else {
      setForm(defaultTask);
    }
  }, [task]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    const now = new Date().toISOString();
    onSave({
      ...form,
      id: form.id || crypto.randomUUID(),
      createdAt: task?.createdAt || now,
      updatedAt: now,
    });
    onClose();
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{task?.id ? '编辑任务' : '新建任务'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>标题</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="任务标题"
              autoFocus
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>日期</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => handleChange('date', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>时间</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => handleChange('time', e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label>优先级</label>
            <select
              value={form.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
            >
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="任务描述（可选）"
              rows={3}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>取消</button>
            <button type="submit" className="btn btn-save">保存</button>
          </div>
        </form>
      </div>
    </div>
  );
}
