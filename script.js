const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const errorMsg = document.getElementById('error-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskValue = input.value.trim();

    // Basic Validation
    if (taskValue === "") {
        errorMsg.style.display = "block";
        return;
    }

    errorMsg.style.display = "none";
    addTask(taskValue);
    input.value = ""; // Clear input
});

function addTask(task) {
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span>${task}</span>
        <span class="delete-btn">&times;</span>
    `;

    // DOM Manipulation: Delete task
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    // Toggle completion
    li.addEventListener('click', (e) => {
        if(e.target.tagName !== 'SPAN' || !e.target.classList.contains('delete-btn')) {
            li.style.textDecoration = li.style.textDecoration === 'line-through' ? 'none' : 'line-through';
            li.style.opacity = li.style.opacity === '0.5' ? '1' : '0.5';
        }
    });

    todoList.appendChild(li);
}