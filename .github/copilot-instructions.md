# AI Coding Agent Instructions - Personal Task Manager

## Project Overview

This is a lightweight **frontend-only task management web application** built with vanilla JavaScript. It's a single-page app focused on:
- Adding tasks with optional due dates
- Removing completed tasks
- Displaying tasks in a responsive card-based UI
- **No backend, no persistence layer** - state is temporary (lost on refresh)

## Architecture Pattern

### File Structure
```
index.html  - Semantic HTML structure with form inputs and task list container
script.js   - Event handlers for add/delete operations (vanilla DOM manipulation)
style.css   - CSS Grid/Flexbox responsive design with animations
```

### Data Flow
1. User types task text and selects optional date
2. Click "Add Task" → `addButton` event listener triggers
3. Create `<li>` element dynamically with task content, date badge, and delete button
4. Append to `#taskList` DOM → immediate UI update
5. Delete: Click "complete" button → removes `<li>` from DOM

**Key Constraint**: All state lives in the DOM. No data structures (arrays/objects) store tasks - the `<ul>` is the source of truth. This is a common pattern for simple prototypes but note this design choice.

## Critical Code Patterns

### DOM Element References
All interactive elements are queried once at script start:
```javascript
const addButton = document.getElementById('addTaskBtn');
const inputField = document.getElementById('taskInput');
const dateField = document.getElementById('taskDate');
const todoList = document.getElementById('taskList');
```
Use these variables, don't re-query selectors in event handlers.

### Event Handler Pattern
Single click handler creates nested DOM structure:
- Creates `<li class="task-item">` with flex layout
- Optionally appends `<span class="task-date">` if date provided
- Always appends `<span class="task-text">` and delete button
- Order matters: date badge renders first, then text, then button (CSS flex row)

### Styling Convention
- **Color scheme**: Cyan background (rgb(0, 255, 229)), dark teal button (rgb(0, 122, 128))
- **Spacing**: 10px gaps, 15px padding on inputs/buttons, 20px margins between sections
- **Animations**: `slideIn` keyframe for new tasks, hover effects use `transform` for smoothness
- **Responsive**: Flex-wrap on input section, fixed max-width 600px container

## Common Development Tasks

### Adding a Feature
1. Create HTML structure in form section or task item template
2. Add CSS classes and style in organized sections (inputs, buttons, task-items separate)
3. Query new element ID/class in script.js
4. Attach event listeners to appropriate selectors (typically inside `addButton` handler or as separate function)
5. Test form clearing: always reset `inputField.value` and `dateField.value` after adding

### Modifying Task Item Display
The task item `<li>` is built dynamically line-by-line. To reorder fields (date left vs right), change the `appendChild()` order in script.js. To change styling, modify `.task-item`, `.task-date`, `.task-text`, or `.delete-btn` classes.

### Styling New Elements
Follow existing conventions:
- Use `transition` for interactive changes (0.2s-0.3s durations)
- Use `transform` for hover effects (avoid changing layout with top/left)
- Keep color palette consistent (refer to rgb(0, 255, 229), rgb(0, 122, 128), #667eea blues)
- Use `border-radius: 10px` for consistent rounded corners

## Integration Points

### HTML-JS Binding
- `#taskInput`, `#taskDate`, `#addTaskBtn`, `#taskList` are the only HTML IDs
- Class names must match CSS (e.g., `.task-item`, `.btn-add`, `.task-date`)
- If renaming IDs, update **both** HTML and JavaScript selectors

### CSS-JS Dependencies
Animations referenced in CSS (`slideIn`) are applied via JS-created classes. Don't remove keyframes without removing class applications.

## Common Pitfalls

- **Don't store task state outside DOM**: If you need persistence, add localStorage logic and synchronize with DOM
- **Trim input**: `taskText.trim()` prevents whitespace-only tasks (already implemented)
- **Date is optional**: Always check `if (taskDate)` before creating date badge
- **Event bubbling**: Delete buttons are inside `<li>`, so click handler targets the button directly, not relying on event delegation
- **Form clearing**: After adding task, both inputs must be cleared or duplicate input may occur on next add

## Testing Notes

Manual testing flow:
1. Type a task, leave date blank → should add task without date badge
2. Type a task, select date → should show date in badge format (YYYY-MM-DD)
3. Click "complete" → task should smoothly slide out and disappear
4. Refresh page → all tasks disappear (no persistence)

No automated tests exist; this is a prototype-stage application.

## Future Enhancement Considerations

If expanding this project:
- Add localStorage to persist tasks between sessions
- Refactor DOM state pattern to explicit data array (e.g., `tasks = [{text, date, id}, ...]`)
- Add date validation/sorting by due date
- Add task edit capability
- Extract task creation/deletion into reusable functions (currently inline in event handler)
