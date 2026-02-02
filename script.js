
    const addButton = document.getElementById('addTaskBtn');
    const inputField = document.getElementById('taskInput');
    const dateField = document.getElementById('taskDate');
    const todoList = document.getElementById('taskList');

    addButton.addEventListener('click', () => {
        const taskText = inputField.value.trim();
        const taskDate = dateField.value;
        if (taskText) {
            const listItem = document.createElement('li');
            listItem.className = 'task-item';

            const taskSpan = document.createElement('span');
            taskSpan.className = 'task-text';
            taskSpan.textContent = taskText;

            if (taskDate) {
                const dateSpan = document.createElement('span');
                dateSpan.className = 'task-date';
                dateSpan.textContent = taskDate;
                listItem.appendChild(dateSpan);
            }
            
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'complete';
            deleteButton.className = 'delete-btn';
            deleteButton.addEventListener('click', () => {
                listItem.remove();
            });
            
            listItem.appendChild(taskSpan);
            listItem.appendChild(deleteButton);
            todoList.appendChild(listItem);
            inputField.value = '';
            dateField.value = '';
        }
    });
