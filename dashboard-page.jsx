import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import DigitalClock from '../components/DigitalClock';
import CreateTaskModal from '../components/CreateTaskModal';
import { useUser } from '../context/userContext';
import { Plus, CheckCircle2, Circle, Trash2 } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Finish React project setup', category: 'Work', priority: 'High', completed: false, createdAt: 'Today' },
      { id: 2, title: 'Review Tailwind CSS UI design', category: 'General', priority: 'Medium', completed: true, createdAt: 'Yesterday' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const toggleTaskCompletion = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.name || 'User'}!</h1>
            <p className="text-slate-500 text-sm">Here is what is on your Task Flow schedule today.</p>
          </div>
          <div className="flex items-center gap-4">
            <DigitalClock />
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition"
            >
              <Plus className="w-5 h-5" />
              Add Task
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-slate-500 text-sm font-medium">Pending Tasks</h3>
            <p className="text-3xl font-bold text-slate-800 mt-2">{pendingCount}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-slate-500 text-sm font-medium">Completed Tasks</h3>
            <p className="text-3xl font-bold text-emerald-600 mt-2">{completedCount}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-slate-500 text-sm font-medium">Total Tasks</h3>
            <p className="text-3xl font-bold text-indigo-600 mt-2">{tasks.length}</p>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Your Tasks</h2>
          {tasks.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No tasks found. Click "+ Add Task" above to get started!</p>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-xl border transition ${
                    task.completed ? 'bg-slate-50 border-slate-200 opacity-75' : 'bg-white border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleTaskCompletion(task.id)} className="text-indigo-600 hover:text-indigo-700">
                      {task.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-slate-400" />}
                    </button>
                    <div>
                      <p className={`font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{task.category}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          task.priority === 'High' ? 'bg-red-100 text-red-700' :
                          task.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => deleteTask(task.id)} className="text-slate-400 hover:text-red-600 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <CreateTaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddTask={handleAddTask}
        />
      </main>
    </div>
  );
}
