import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import Calendar from './components/Calendar';
import CalendarHeader from './components/CalendarHeader';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

export default function App() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [view, setView] = useState('month');
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.loadTasks().then(setTasks);
    }
  }, []);

  const save = useCallback((newTasks) => {
    setTasks(newTasks);
    if (window.electronAPI) {
      window.electronAPI.saveTasks(newTasks);
    }
  }, []);

  function handleToggle(task) {
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t
    );
    save(updated);
  }

  function handleDelete(id) {
    save(tasks.filter((t) => t.id !== id));
  }

  function handleSave(taskData) {
    const exists = tasks.find((t) => t.id === taskData.id);
    if (exists) {
      save(tasks.map((t) => (t.id === taskData.id ? taskData : t)));
    } else {
      save([...tasks, taskData]);
    }
  }

  function handleEdit(task) {
    setEditingTask(task);
    setShowModal(true);
  }

  function handleAdd() {
    setEditingTask(null);
    setShowModal(true);
  }

  function handlePrev() {
    const unit = view === 'month' ? 'month' : view === 'week' ? 'week' : 'day';
    setCurrentDate((d) => d.subtract(1, unit));
  }

  function handleNext() {
    const unit = view === 'month' ? 'month' : view === 'week' ? 'week' : 'day';
    setCurrentDate((d) => d.add(1, unit));
  }

  function handleToday() {
    setCurrentDate(dayjs());
    setSelectedDate(dayjs());
  }

  function handleViewChange(newView) {
    setView(newView);
  }

  function handleSelectDate(date) {
    setSelectedDate(date);
  }

  return (
    <div className="app">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onViewChange={handleViewChange}
      />
      <div className="app-body">
        <div className="calendar-panel">
          <Calendar
            currentDate={currentDate}
            view={view}
            selectedDate={selectedDate}
            tasks={tasks}
            onSelectDate={handleSelectDate}
          />
        </div>
        <div className="task-panel">
          <TaskList
            selectedDate={selectedDate}
            tasks={tasks}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAdd={handleAdd}
          />
        </div>
      </div>
      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
