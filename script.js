document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const addTaskForm = document.getElementById('addTaskForm');
    const taskTitleInput = document.getElementById('taskTitle');
    const taskDescriptionInput = document.getElementById('taskDescription');
    const tasksList = document.getElementById('tasksList');
    const taskCount = document.getElementById('taskCount');
    
    // Массив для хранения задач
    let tasks = [];
    
    // Функция для обновления счетчика задач
    function updateTaskCount() {
        const count = tasks.length;
        taskCount.textContent = `${count} ${getTaskWordForm(count)}`;
    }
    
    // Функция для получения правильной формы слова "задача"
    function getTaskWordForm(count) {
        if (count % 10 === 1 && count % 100 !== 11) {
            return 'задача';
        } else if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
            return 'задачи';
        } else {
            return 'задач';
        }
    }
    
    // Функция для отображения задач
    function renderTasks() {
        // Очищаем список
        tasksList.innerHTML = '';
        
        // Если задач нет, показываем сообщение
        if (tasks.length === 0) {
            tasksList.innerHTML = `
                <div class="empty-tasks">
                    <p>У вас пока нет задач</p>
                    <p>Добавьте первую задачу с помощью формы выше</p>
                </div>
            `;
            return;
        }
        
        // Добавляем каждую задачу в список
        tasks.forEach((task, index) => {
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';
            taskCard.innerHTML = `
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                <div class="task-actions">
                    <button class="delete-btn" data-index="${index}">Удалить</button>
                </div>
            `;
            tasksList.appendChild(taskCard);
        });
        
        // Добавляем обработчики событий для кнопок удаления
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                deleteTask(index);
            });
        });
    }
    
    // Функция для экранирования HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Функция для добавления задачи
    function addTask(title, description) {
        const newTask = {
            title: title.trim(),
            description: description.trim(),
            id: Date.now() // Простой способ создания уникального ID
        };
        
        tasks.push(newTask);
        updateTaskCount();
        renderTasks();
    }
    
    // Функция для удаления задачи
    function deleteTask(index) {
        tasks.splice(index, 1);
        updateTaskCount();
        renderTasks();
    }
    
    // Обработчик отправки формы
    addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = taskTitleInput.value;
        const description = taskDescriptionInput.value;
        
        // Проверяем, что название задачи не пустое
        if (!title.trim()) {
            alert('Пожалуйста, введите название задачи');
            taskTitleInput.focus();
            return;
        }
        
        // Добавляем задачу
        addTask(title, description);
        
        // Очищаем форму
        addTaskForm.reset();
        taskTitleInput.focus();
    });
    
    // Инициализация
    updateTaskCount();
    
    // Добавим несколько примеров задач для демонстрации
    // В реальном приложении этот код нужно удалить
    setTimeout(() => {
        if (tasks.length === 0) {
            addTask('Пример задачи', 'Это пример задачи. Вы можете удалить её или добавить свои собственные задачи.');
        }
    }, 1000);
});