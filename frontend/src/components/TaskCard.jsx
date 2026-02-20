import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, showUser }) => {
    return (
        <div className="task-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{task.title}</h3>
                <span className={`badge badge-${task.status.replace(' ', '-')}`}>
                    {task.status}
                </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                {task.description || 'No description'}
            </p>
            {showUser && task.user && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Assigned to: <strong>{task.user.name}</strong> ({task.user.email})
                </p>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button onClick={() => onEdit(task)} className="btn" style={{ padding: '0.25rem', color: 'var(--text-muted)' }}>
                    <Edit2 size={18} />
                </button>
                <button onClick={() => onDelete(task.id)} className="btn" style={{ padding: '0.25rem', color: 'var(--error)' }}>
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
