# Task Manager

A modern, accessible task management application built with vanilla JavaScript, HTML, and CSS. Stay organized and productive with an intuitive interface that works seamlessly across all devices.

![Task Manager](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Features

### Core Functionality

- **Add, Complete, and Delete Tasks** - Intuitive task management
- **Filter Tasks** - View all, active, or completed tasks
- **Task Statistics** - Real-time tracking of total, active, and completed tasks
- **Local Storage** - Tasks persist across browser sessions
- **Dark Mode** - Toggle between light and dark themes with system preference detection

### User Experience

- **Modern UI** - Clean, gradient-based design with smooth animations
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Keyboard Shortcuts** - Power user features for faster workflow
- **Accessibility First** - WCAG compliant with full screen reader support
- **Print Friendly** - Optimized styles for printing task lists

## Quick Start

### Installation

1. **Clone or Download** this repository
2. **Open** `index.html` in your web browser
3. **Start managing** your tasks!

No build process, dependencies, or installation required. Just open and use.

### Usage

#### Adding Tasks

1. Type your task in the input field
2. Press `Enter` or click the **Add Task** button
3. Your task appears at the top of the list

#### Managing Tasks

- **Complete a task:** Click the checkbox next to the task
- **Delete a task:** Click the **Delete** button (appears on hover)
- **Filter tasks:** Use the All/Active/Completed filter buttons

#### Dark Mode

- **Click** the sun/moon icon in the header to toggle theme
- **Keyboard shortcut:** `Ctrl/Cmd + Shift + T`
- Theme preference is automatically saved

## Keyboard Shortcuts

| Shortcut               | Action                    |
| ---------------------- | ------------------------- |
| `Ctrl/Cmd + Shift + C` | Clear all completed tasks |
| `Ctrl/Cmd + Shift + T` | Toggle dark/light mode    |

## Features Deep Dive

### Dark Mode Support

- **Manual Toggle:** Click the theme button in the header
- **System Preference:** Automatically detects your OS theme preference
- **Persistent:** Your choice is saved and remembered
- **Smooth Transitions:** All colors and elements transition smoothly

### Accessibility Features

- **Semantic HTML5:** Proper use of `<header>`, `<main>`, `<section>`, etc.
- **ARIA Labels:** Comprehensive labeling for screen readers
- **Keyboard Navigation:** Full functionality without a mouse
- **Focus Indicators:** Clear visual focus states
- **Screen Reader Announcements:** Dynamic updates are announced
- **Color Contrast:** WCAG AA compliant color combinations

### Local Storage

Tasks are automatically saved to your browser's local storage:

- No server required
- Instant save on every change
- Survives page refreshes
- Private to your browser

### Responsive Design

Breakpoints optimized for:

- **Desktop:** Full-featured layout with hover effects
- **Tablet (≤640px):** Adjusted spacing and layout
- **Mobile (≤400px):** Single-column statistics layout

## Project Structure

```
task-manager/
├── index.html          # Main HTML structure
├── styles.css          # All styles and themes
├── script.js           # Application logic
└── README.md           # This file
```

## Technical Details

### Built With

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript (ES6+)** - No frameworks or libraries
- **LocalStorage API** - Data persistence

### Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### CSS Features

- CSS Custom Properties (Variables) for theming
- CSS Grid for responsive layouts
- Flexbox for component alignment
- CSS Animations and Transitions
- Media queries for responsive design
- `prefers-color-scheme` for system theme detection

### JavaScript Patterns

- ES6 Class-based architecture
- Event delegation for better performance
- Error handling for localStorage operations
- XSS prevention through HTML escaping
- Clear separation of concerns

## Security

### XSS Prevention

The application includes protection against Cross-Site Scripting (XSS) attacks:

- User input is escaped before rendering to DOM
- `escapeHtml()` method sanitizes all task text
- No use of `innerHTML` with raw user data

### Data Privacy

- All data stored locally in browser
- No server communication
- No tracking or analytics
- No external dependencies

## Future Enhancements

Potential features for future versions:

- [ ] Task editing functionality
- [ ] Task priority levels
- [ ] Due dates and reminders
- [ ] Task categories/tags
- [ ] Search functionality
- [ ] Drag-and-drop reordering
- [ ] Undo/Redo functionality
- [ ] Data export/import (JSON)
- [ ] Multi-device sync (with backend)
- [ ] Recurring tasks
- [ ] Task notes/descriptions
- [ ] Subtasks/checklists

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - feel free to use it for personal or commercial projects.

## Author

**tbr117** - [GitHub Profile](https://github.com/tbr117)

## Troubleshooting tips

If you encounter any issues or have questions:

1. Check the browser console for error messages
2. Ensure JavaScript is enabled in your browser
3. Try clearing your browser cache

- Check localStorage is not disabled
