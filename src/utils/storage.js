export const STORAGE_KEY = 'smart_planner_tasks';

export const getTasks = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('Error reading tasks from LocalStorage', error);
        return {};
    }
};

export const saveTasks = (tasks) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to LocalStorage', error);
    }
};
