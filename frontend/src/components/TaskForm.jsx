import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialData, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending'
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        if (!initialData) {
            setFormData({ title: '', description: '', status: 'pending' });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-card" style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>{initialData ? 'Edit Task' : 'Create Task'}</h3>
            <div>
                <label>Title</label>
                <input
                    type="text"
                    className="input"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                />
            </div>
            <div>
                <label>Description</label>
                <textarea
                    className="input"
                    style={{ minHeight: '100px' }}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
            </div>
            <div>
                <label>Status</label>
                <select
                    className="input"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit" className="btn btn-primary">
                    {initialData ? 'Update Task' : 'Add Task'}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="btn" style={{ background: '#e2e8f0' }}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default TaskForm;
