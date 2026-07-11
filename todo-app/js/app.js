// Main App Logic
const App = (() => {
    let currentFilters = {
        status: 'all',
        priority: null,
        category: null,
        search: ''
    };

    let currentSort = 'date';

    return {
        init() {
            this.setupEventListeners();
            UI.loadDarkModeSetting();
            this.refreshUI();
        },

        setupEventListeners() {
            // Add task
            document.getElementById('addTaskBtn').addEventListener('click', () => this.addTask());
            document.getElementById('taskInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addTask();
            });

            // Filters
            document.querySelectorAll('[data-filter]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
                    e.target.closest('.filter-btn').classList.add('active');
                    currentFilters.status = e.target.closest('.filter-btn').getAttribute('data-filter');
                    this.refreshUI();
                });
            });

            // Search
            document.getElementById('searchInput').addEventListener('input', (e) => {
                currentFilters.search = e.target.value;
                this.refreshUI();
            });

            // Dark mode
            document.getElementById('darkModeToggle').addEventListener('click', () => {
                UI.toggleDarkMode();
            });

            // Edit modal
            document.getElementById('closeEditModal').addEventListener('click', () => UI.closeEditModal());
            document.getElementById('cancelEditBtn').addEventListener('click', () => UI.closeEditModal());
            document.getElementById('saveEditBtn').addEventListener('click', () => UI.saveEditedTask());

            // Export/Import
            document.getElementById('exportBtn').addEventListener('click', () => this.exportTasks());
            document.getElementById('importBtn').addEventListener('click', () => {
                document.getElementById('fileInput').click();
            });
            document.getElementById('fileInput').addEventListener('change', (e) => this.importTasks(e));

            // Clear all
            document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAllTasks());

            // Sort
            document.getElementById('sortBtn').addEventListener('click', () => this.showSortMenu());
        },

        addTask() {
            const input = document.getElementById('taskInput');
            const title = input.value.trim();

            if (!title) {
                UI.showToast('Please enter a task title', 'error');
                return;
            }

            const priority = document.getElementById('prioritySelect').value;
            const category = document.getElementById('categorySelect').value;
            const dueDate = document.getElementById('dueDateInput').value;

            const task = {
                title,
                description: '',
                completed: false,
                priority,
                category,
                dueDate
            };

            StorageManager.addTask(task);
            input.value = '';
            document.getElementById('prioritySelect').value = 'medium';
            document.getElementById('dueDateInput').value = '';

            UI.showToast('Task added successfully', 'success');
            this.refreshUI();
        },

        refreshUI() {
            let tasks = StorageManager.getTasks();
            tasks = Utils.filterTasks(tasks, currentFilters);
            tasks = Utils.sortTasks(tasks, currentSort);

            UI.renderTasks(tasks);
            UI.updateStats();
        },

        exportTasks() {
            const tasks = StorageManager.getTasks();
            StorageManager.exportTasks(tasks);
            UI.showToast('Tasks exported successfully', 'success');
        },

        importTasks(event) {
            const file = event.target.files[0];
            if (!file) return;

            StorageManager.importTasks(file).then(() => {
                UI.showToast('Tasks imported successfully', 'success');
                this.refreshUI();
            }).catch(error => {
                UI.showToast('Error importing tasks: ' + error, 'error');
            });
        },

        clearAllTasks() {
            if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) {
                StorageManager.clearAllTasks();
                UI.showToast('All tasks cleared', 'success');
                this.refreshUI();
            }
        },

        showSortMenu() {
            const sortOptions = {
                'date': 'Date Created',
                'priority': 'Priority',
                'dueDate': 'Due Date'
            };

            const selected = Object.keys(sortOptions)
                .map(key => `${key === currentSort ? '✓' : ' '} ${sortOptions[key]}`)
                .join('\n');

            const option = prompt('Sort by:\n' + selected, currentSort);
            if (option && Object.keys(sortOptions).includes(option)) {
                currentSort = option;
                this.refreshUI();
            }
        },

        getCurrentFilters() {
            return currentFilters;
        },

        setCurrentSort(sort) {
            currentSort = sort;
        }
    };
})();

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
