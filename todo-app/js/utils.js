// Utility Functions
const Utils = (() => {
    return {
        generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2);
        },

        formatDate(dateString) {
            if (!dateString) return '';
            const date = new Date(dateString);
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            if (date.toDateString() === today.toDateString()) {
                return 'Today';
            }
            if (date.toDateString() === tomorrow.toDateString()) {
                return 'Tomorrow';
            }

            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        },

        isOverdue(dueDate) {
            if (!dueDate) return false;
            const date = new Date(dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            date.setHours(0, 0, 0, 0);
            return date < today;
        },

        getPriorityColor(priority) {
            const colors = {
                high: '#ef4444',
                medium: '#f59e0b',
                low: '#10b981'
            };
            return colors[priority] || colors.low;
        },

        getCategoryIcon(category) {
            const icons = {
                work: 'fas fa-briefcase',
                personal: 'fas fa-user',
                shopping: 'fas fa-shopping-bag',
                health: 'fas fa-heartbeat',
                finance: 'fas fa-wallet'
            };
            return icons[category] || 'fas fa-tag';
        },

        sortTasks(tasks, sortBy) {
            const sorted = [...tasks];
            switch (sortBy) {
                case 'priority':
                    const priorityOrder = { high: 0, medium: 1, low: 2 };
                    return sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
                case 'dueDate':
                    return sorted.sort((a, b) => {
                        if (!a.dueDate) return 1;
                        if (!b.dueDate) return -1;
                        return new Date(a.dueDate) - new Date(b.dueDate);
                    });
                case 'date':
                default:
                    return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            }
        },

        filterTasks(tasks, filters) {
            return tasks.filter(task => {
                // Filter by status
                if (filters.status === 'active' && task.completed) return false;
                if (filters.status === 'completed' && !task.completed) return false;

                // Filter by priority
                if (filters.priority && task.priority !== filters.priority) return false;

                // Filter by category
                if (filters.category && task.category !== filters.category) return false;

                // Search
                if (filters.search) {
                    const search = filters.search.toLowerCase();
                    const titleMatch = task.title.toLowerCase().includes(search);
                    const descMatch = task.description && task.description.toLowerCase().includes(search);
                    if (!titleMatch && !descMatch) return false;
                }

                return true;
            });
        },

        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        copyToClipboard(text) {
            navigator.clipboard.writeText(text).catch(err => console.error('Copy failed:', err));
        },

        getTaskStats(tasks) {
            return {
                total: tasks.length,
                completed: tasks.filter(t => t.completed).length,
                active: tasks.filter(t => !t.completed).length,
                byPriority: {
                    high: tasks.filter(t => t.priority === 'high').length,
                    medium: tasks.filter(t => t.priority === 'medium').length,
                    low: tasks.filter(t => t.priority === 'low').length
                },
                byCategory: tasks.reduce((acc, t) => {
                    acc[t.category] = (acc[t.category] || 0) + 1;
                    return acc;
                }, {})
            };
        }
    };
})();
