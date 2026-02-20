import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { LogOut, Plus } from 'lucide-react';

const DashboardPage = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const data = await taskService.getTasks();
            setTasks(data);
        } catch (err) {
            setError('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateOrUpdate = async (taskData) => {
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask.id, taskData);
            } else {
                await taskService.createTask(taskData);
            }
            setIsFormOpen(false);
            setEditingTask(null);
            fetchTasks();
        } catch (err) {
            setError('Failed to save task');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id);
                fetchTasks();
            } catch (err) {
                setError('Failed to delete task');
            }
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setIsFormOpen(true);
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem' }}>Welcome, {user?.name}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Role: <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{user?.role}</span></p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => setIsFormOpen(!isFormOpen)} className="btn btn-primary" style={{ gap: '0.5rem' }}>
                        <Plus size={20} /> New Task
                    </button>
                    <button onClick={logout} className="btn" style={{ background: '#fee2e2', color: '#ef4444', gap: '0.5rem' }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </header>

            {error && <p style={{ color: 'var(--error)', marginBottom: '1rem' }}>{error}</p>}

            {isFormOpen && (
                <TaskForm
                    onSubmit={handleCreateOrUpdate}
                    initialData={editingTask}
                    onCancel={() => { setIsFormOpen(false); setEditingTask(null); }}
                />
            )}

            {loading ? (
                <p>Loading tasks...</p>
            ) : (
                <div className="task-grid">
                    {tasks.length > 0 ? (
                        tasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                showUser={user.role === 'admin'}
                            />
                        ))
                    ) : (
                        <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                            No tasks found. Create one to get started!
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
