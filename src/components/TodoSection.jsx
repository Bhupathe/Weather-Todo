import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, Circle } from 'lucide-react';
import { format } from 'date-fns';
import { getTasks, saveTasks } from '../utils/storage';

export function TodoSection({ selectedDate }) {
    const [tasksByDate, setTasksByDate] = useState(getTasks());
    const [inputValue, setInputValue] = useState('');

    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    const currentTasks = tasksByDate[dateKey] || [];

    // Sync to local storage whenever tasks change
    useEffect(() => {
        saveTasks(tasksByDate);
    }, [tasksByDate]);

    const handleAddTask = () => {
        if (!inputValue.trim()) return;

        const newTask = {
            id: Date.now(),
            text: inputValue.trim(),
            completed: false,
        };

        setTasksByDate(prev => ({
            ...prev,
            [dateKey]: [...(prev[dateKey] || []), newTask],
        }));
        setInputValue('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    const toggleCompletion = (taskId) => {
        setTasksByDate(prev => {
            const tasks = prev[dateKey] || [];
            return {
                ...prev,
                [dateKey]: tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
            };
        });
    };

    const deleteTask = (taskId) => {
        setTasksByDate(prev => {
            const tasks = prev[dateKey] || [];
            return {
                ...prev,
                [dateKey]: tasks.filter(t => t.id !== taskId)
            };
        });
    };

    return (
        <div className="todo-section">
            <div className="section-header">
                <h2>Tasks</h2>
                <span className="task-count">{currentTasks.filter(t => !t.completed).length} remaining</span>
            </div>

            <div className="todo-input-container">
                <input
                    type="text"
                    placeholder="Add a new task (Press Enter)"
                    className="todo-input"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button className="add-btn" onClick={handleAddTask}>
                    <Plus size={20} />
                </button>
            </div>

            <div className="todo-list">
                {currentTasks.map(task => (
                    <div key={task.id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
                        <button className="check-btn" onClick={() => toggleCompletion(task.id)}>
                            {task.completed ? <Check size={20} className="text-green" /> : <Circle size={20} className="text-gray" />}
                        </button>
                        <span className="task-text">{task.text}</span>
                        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
                {currentTasks.length === 0 && (
                    <div className="empty-state">No tasks for this day. Enjoy your free time!</div>
                )}
            </div>
        </div>
    );
}
