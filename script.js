const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const dataDiv = document.querySelector('.data');


function loadTodos() {
    const todosJSON = localStorage.getItem('todos');
    if (todosJSON) {
        const todos = JSON.parse(todosJSON);
        todos.forEach(function (todoText) {
            createAndAppendParagraph(todoText);
        });
    }
}


function createAndAppendParagraph(text) {
    const newParagraph = document.createElement('li');
    newParagraph.textContent = text;
    dataDiv.appendChild(newParagraph);
}


todoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const todoText = todoInput.value.trim();

    if (todoText !== '') {
        createAndAppendParagraph(todoText);

        saveTodoToLocalStorage(todoText);

        todoInput.value = '';
    }
});


function saveTodoToLocalStorage(newTodo) {
    let todos = [];

    const existingTodosJSON = localStorage.getItem('todos');
    if (existingTodosJSON) {
        todos = JSON.parse(existingTodosJSON);
    }

    todos.push(newTodo);

    localStorage.setItem('todos', JSON.stringify(todos));
}


loadTodos();


