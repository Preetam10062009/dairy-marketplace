// Local Storage Management
const StorageManager = (() => {
    const STORAGE_KEY = 'todoapp_tasks';
    const SETTINGS_KEY = 'todoapp_settings';

    return {
        getTasks() {
            try {
                const tasks = localStorage.getItem(STORAGE_KEY);
                return tasks ? JSON.parse(tasks) : [];
            } catch (error) {
                console.error('Error reading tasks:', error);
                return [];
            }
        },

        saveTasks(tasks) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
                return true;
            } catch (error) {
                console.error('Error saving tasks:', error);
                return false;
            }
        },

        addTask(task) {
            const tasks = this.getTasks();
            task.id = Date.now().toString();
            task.createdAt = new Date().toISOString();
            task.updatedAt = new Date().toISOString();
            tasks.push(task);
            this.saveTasks(tasks);
            return task;
        },

        updateTask(id, updates) {
            const tasks = this.getTasks();
            const taskIndex = tasks.findIndex(t => t.id === id);
            if (taskIndex !== -1) {
                tasks[taskIndex] = { ...tasks[taskIndex], ...updates, updatedAt: new Date().toISOString() };
                this.saveTasks(tasks);
                return tasks[taskIndex];
            }
            return null;
        },

        deleteTask(id) {
            const tasks = this.getTasks();
            const filtered = tasks.filter(t => t.id !== id);
            this.saveTasks(filtered);
            return filtered;
        },

        clearAllTasks() {
            localStorage.removeItem(STORAGE_KEY);
            return [];
        },

        getSettings() {
            try {
                const settings = localStorage.getItem(SETTINGS_KEY);
                return settings ? JSON.parse(settings) : { darkMode: false, sortBy: 'date', filterBy: 'all' };
            } catch (error) {
                return { darkMode: false, sortBy: 'date', filterBy: 'all' };
            }
        },

        saveSettings(settings) {
            try {
                localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
                return true;
            } catch (error) {
                console.error('Error saving settings:', error);
                return false;
            }
        },

        exportTasks(tasks) {
            const dataStr = JSON.stringify(tasks, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `tasks_${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            URL.revokeObjectURL(url);
        },

        importTasks(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const tasks = JSON.parse(e.target.result);
                        if (Array.isArray(tasks)) {
                            this.saveTasks(tasks);
                            resolve(tasks);
                        } else {
                            reject('Invalid file format');
                        }
                    } catch (error) {
                        reject('Error parsing file: ' + error.message);
                    }
                };
                reader.onerror = () => reject('Error reading file');
                reader.readAsText(file);
            });
        },

        getStorageInfo() {
            const tasks = this.getTasks();
            const taskSize = new Blob([JSON.stringify(tasks)]).size;
            const settings = this.getSettings();
            const settingsSize = new Blob([JSON.stringify(settings)]).size;
            return {
                taskCount: tasks.length,
                size: (taskSize + settingsSize) / 1024, // in KB
                estimatedLimit: 5120 // 5MB in KB
            };
        }
    };
})();
