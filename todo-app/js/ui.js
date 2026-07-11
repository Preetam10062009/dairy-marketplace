// UI Management
const UI = (() => {
    let editingTaskId = null;

    return {
        renderTasks(tasks) {
            const tasksList = document.getElementById('tasksList');
            const emptyState = document.getElementById('emptyState');

            if (tasks.length === 0) {
                tasksList.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }

            emptyState.style.display = 'none';
            tasksList.innerHTML = tasks.map(task => this.createTaskHTML(task)).join('');
            this.attachTaskListeners();
        },

        createTaskHTML(task) {
            const isOverdue = Utils.isOverdue(task.dueDate) && !task.completed;
            const dueDateClass = isOverdue ? 'overdue' : 'due-date-tag';

            return `
                <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority" data-task-id="${task.id}">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                    <div class="task-content">
                        <div class="task-title">${this.escapeHTML(task.title)}</div>
                        ${task.description ? `<div class="task-description">${this.escapeHTML(task.description)}</div>` : ''}
                        <div class="task-meta">
                            <span class="task-tag priority-tag ${task.priority}">
                                <i class="fas fa-flag"></i> ${task.priority}
                            </span>
                            <span class="task-tag category-tag">
                                <i class="${Utils.getCategoryIcon(task.category)}"></i> ${task.category}
                            </span>
                            ${task.dueDate ? `
                                <span class="task-tag ${dueDateClass}">
                                    <i class="fas fa-calendar"></i> ${Utils.formatDate(task.dueDate)}
                                </span>
                            ` : ''}
                        </div>
                    </div>
                    <div class="task-actions">
                        <button class="task-btn edit-btn" title="Edit task">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="task-btn delete-btn delete" title="Delete task">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        },

        escapeHTML(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, m => map[m]);
        },

        attachTaskListeners() {
            document.querySelectorAll('.task-item').forEach(item => {
                const checkbox = item.querySelector('.task-checkbox');
                const editBtn = item.querySelector('.edit-btn');
                const deleteBtn = item.querySelector('.delete-btn');
                const taskId = item.getAttribute('data-task-id');

                checkbox.addEventListener('change', () => {
                    const tasks = StorageManager.getTasks();
                    const task = tasks.find(t => t.id === taskId);
                    if (task) {
                        task.completed = checkbox.checked;
                        StorageManager.saveTasks(tasks);
                        App.refreshUI();
                    }
                });

                editBtn.addEventListener('click', () => this.openEditModal(taskId));
                deleteBtn.addEventListener('click', () => this.deleteTask(taskId));
            });
        },

        openEditModal(taskId) {
            editingTaskId = taskId;
            const tasks = StorageManager.getTasks();
            const task = tasks.find(t => t.id === taskId);

            if (task) {
                document.getElementById('editTaskTitle').value = task.title;
                document.getElementById('editTaskDescription').value = task.description || '';
                document.getElementById('editTaskPriority').value = task.priority;
                document.getElementById('editTaskCategory').value = task.category;
                document.getElementById('editTaskDueDate').value = task.dueDate || '';

                document.getElementById('editModal').classList.add('active');
            }
        },

        closeEditModal() {
            document.getElementById('editModal').classList.remove('active');
            editingTaskId = null;
        },

        saveEditedTask() {
            if (!editingTaskId) return;

            const updates = {
                title: document.getElementById('editTaskTitle').value.trim(),
                description: document.getElementById('editTaskDescription').value.trim(),
                priority: document.getElementById('editTaskPriority').value,
                category: document.getElementById('editTaskCategory').value,
                dueDate: document.getElementById('editTaskDueDate').value
            };

            if (!updates.title) {
                this.showToast('Task title cannot be empty', 'error');
                return;
            }

            StorageManager.updateTask(editingTaskId, updates);
            this.closeEditModal();
            App.refreshUI();
            this.showToast('Task updated successfully', 'success');
        },

        deleteTask(taskId) {
            if (confirm('Are you sure you want to delete this task?')) {
                StorageManager.deleteTask(taskId);
                App.refreshUI();
                this.showToast('Task deleted', 'success');
            }
        },

        updateStats() {
            const tasks = StorageManager.getTasks();
            const stats = Utils.getTaskStats(tasks);

            document.getElementById('totalTasks').textContent = stats.total;
            document.getElementById('completedTasks').textContent = stats.completed;
            document.getElementById('activeTasks').textContent = stats.active;
        },

        showToast(message, type = 'info') {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.className = `toast show ${type}`;

            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        },

        toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            const settings = StorageManager.getSettings();
            settings.darkMode = isDark;
            StorageManager.saveSettings(settings);
        },

        loadDarkModeSetting() {
            const settings = StorageManager.getSettings();
            if (settings.darkMode) {
                document.body.classList.add('dark-mode');
            }
        },

        getEditingTaskId() {
            return editingTaskId;
        }
    };
})();
