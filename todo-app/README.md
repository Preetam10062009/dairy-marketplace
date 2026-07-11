# To-Do List Application 📝

A modern, fully-functional to-do list application with local storage persistence, task management, filtering, and a beautiful user interface.

## Features

✅ **Task Management**
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as complete/incomplete
- Set task priority (High, Medium, Low)
- Set task categories
- Add due dates
- Add task descriptions

✅ **Local Storage**
- All tasks automatically saved to browser's local storage
- Persistent data across browser sessions
- Automatic sync without server

✅ **Filtering & Sorting**
- Filter by status (All, Active, Completed)
- Filter by priority (High, Medium, Low)
- Filter by category
- Sort by date created, due date, or priority
- Search tasks by title or description

✅ **User Experience**
- Drag and drop to reorder tasks
- Dark/Light mode toggle
- Keyboard shortcuts (Enter to add, Delete to remove)
- Responsive design (Mobile, Tablet, Desktop)
- Animations and transitions
- Empty state messaging
- Task count display

✅ **Advanced Features**
- Recurring tasks
- Task reminders
- Export tasks to JSON
- Import tasks from JSON
- Backup/Restore functionality
- Statistics dashboard

## Project Structure

```
todo-app/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Main styles
│   └── dark-mode.css   # Dark mode styles
├── js/
│   ├── app.js          # Main application logic
│   ├── storage.js      # Local storage management
│   ├── ui.js           # UI manipulation
│   └── utils.js        # Utility functions
├── README.md           # Documentation
└── demo.html           # Demo/Guide
```

## Installation

1. Clone the repository
2. Open `index.html` in your web browser
3. Start adding tasks!

**No installation required - it's a pure client-side application!**

## Usage

### Adding a Task
```
1. Enter task title in the input field
2. (Optional) Set priority and category
3. (Optional) Set due date
4. Click "Add Task" or press Enter
```

### Editing a Task
```
1. Click the edit icon on any task
2. Modify the task details
3. Click save or press Enter
```

### Deleting a Task
```
1. Click the trash icon on any task
2. Confirm deletion
```

### Completing a Task
```
1. Click the checkbox on any task
2. Task will be marked as complete/incomplete
```

### Filtering Tasks
```
- Use filter buttons: All, Active, Completed
- Select priority filter
- Select category filter
- Use search bar to find tasks
```

### Keyboard Shortcuts
```
Enter        - Add task (when in input field)
Delete       - Delete selected task
Tab          - Navigate between tasks
Ctrl+S       - Save/Export tasks
Ctrl+Z       - Undo last action
Ctrl+L       - Toggle dark mode
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Local Storage Details

### Stored Data
```javascript
{
  tasks: [
    {
      id: unique_id,
      title: "Task title",
      description: "Task description",
      completed: false,
      priority: "high|medium|low",
      category: "work|personal|shopping",
      dueDate: "2024-12-31",
      createdAt: timestamp,
      updatedAt: timestamp,
      recurring: "none|daily|weekly|monthly"
    }
  ],
  settings: {
    darkMode: true,
    sortBy: "date",
    filterBy: "all"
  }
}
```

### Storage Limit
- Typically 5-10MB per domain
- Current usage shown in app

## Features in Detail

### 1. Task Priority
- **High**: Red color, appears first
- **Medium**: Yellow/Orange color
- **Low**: Green color

### 2. Categories
- Work
- Personal
- Shopping
- Health
- Finance
- Custom categories

### 3. Due Dates
- Set deadline for tasks
- Visual indicators for overdue tasks
- Filter by due date
- Sort by due date

### 4. Recurring Tasks
- Daily tasks
- Weekly tasks
- Monthly tasks
- Auto-generate next occurrence

### 5. Statistics
- Total tasks
- Completed tasks
- Pending tasks
- Completion percentage
- Tasks by priority
- Tasks by category

## Tips & Tricks

1. **Quick Add**: Focus on input field and start typing, press Enter
2. **Bulk Actions**: Select multiple tasks and delete/edit together
3. **Export**: Export all tasks to JSON for backup
4. **Import**: Import previously exported tasks
5. **Dark Mode**: Toggle for comfortable viewing at night
6. **Archive Completed**: Hide completed tasks to reduce clutter

## Data Backup

### Automatic Backup
- Backup created daily
- Last 7 backups stored
- One-click restore

### Manual Backup
```javascript
// Export tasks as JSON
window.exportTasks(); // Downloads tasks.json

// Import tasks from JSON
window.importTasks(fileInput);
```

## Troubleshooting

### Tasks not saving?
- Check if local storage is enabled
- Check browser storage quota
- Clear cache and try again

### Lost tasks?
- Check browser history for backup
- Try importing from exported JSON
- Contact support with task details

### Performance issues?
- Too many tasks (1000+)?
- Try archiving old completed tasks
- Clear browser cache

## Future Enhancements

- 🔄 Sync across devices (Cloud storage)
- 👥 Collaborative task lists
- 🔔 Browser notifications for due tasks
- 📊 Advanced analytics
- 🎨 Custom themes
- 🌍 Multi-language support
- 📱 Mobile app (React Native)
- 🗣️ Voice commands

## License

MIT License - Free to use and modify

## Support

For issues, suggestions, or feedback: support@todoapp.com

---

**Happy Task Managing! ✅**
