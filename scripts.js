const todoInput = document.querySelector('.todo-input');
const todoEmpty = document.getElementById('todo-empty');
const todoList = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterAll = document.getElementById('filter-all');
const filterActive = document.getElementById('filter-active');
const filterCompleted = document.getElementById('filter-completed');



function updateItemsLeft() {
  const activeTodos = document.querySelectorAll('.todo-item:not(.completed)').length;
  itemsLeft.textContent = `${activeTodos} ${activeTodos === 1 ? 'item' : 'items'} left`;

  
  const todos = document.querySelectorAll('.todo-item').length;
  todoEmpty.style.display = todos === 0 ? 'block' : 'none';
}


function createTodo(text) {
  const todoItem = document.createElement('div');
  todoItem.classList.add('todo-item');

  todoItem.innerHTML = `
    <div>
      <span class="todo-check"></span>
      <span class="todo-text">${text}</span>
    </div>
  `;

 
  const check = todoItem.querySelector('.todo-check');
  check.addEventListener('click', () => {
    todoItem.classList.toggle('completed');
    check.classList.toggle('checked');
    updateItemsLeft();
  });

 
  todoList.insertBefore(todoItem, document.querySelector('.todo-footer'));
  updateItemsLeft();
}


todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && todoInput.value.trim() !== '') {
    createTodo(todoInput.value.trim());
    todoInput.value = '';
  }
});


clearCompletedBtn.addEventListener('click', () => {
  document.querySelectorAll('.todo-item.completed').forEach(todo => todo.remove());
  updateItemsLeft();
});


filterAll.addEventListener('click', () => {
  document.querySelectorAll('.todo-item').forEach(todo => {
    todo.style.display = 'flex';
  });
});

filterActive.addEventListener('click', () => {
  document.querySelectorAll('.todo-item').forEach(todo => {
    todo.style.display = todo.classList.contains('completed') ? 'none' : 'flex';
  });
});

filterCompleted.addEventListener('click', () => {
  document.querySelectorAll('.todo-item').forEach(todo => {
    todo.style.display = todo.classList.contains('completed') ? 'flex' : 'none';
  });
});


updateItemsLeft();
