const api = '/api/todos';
const listEl = document.getElementById('list');
const form = document.getElementById('newForm');
const input = document.getElementById('newTitle');

async function fetchTodos() {
  const res = await fetch(api);
  const todos = await res.json();
  listEl.innerHTML = '';
  todos.forEach(renderTodo);
}

function renderTodo(todo) {
  const div = document.createElement('div');
  div.className = 'todo';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  const title = document.createElement('span');
  title.textContent = todo.title;
  if (todo.completed) title.classList.add('completed');

  checkbox.addEventListener('change', async () => {
    const res = await fetch(`${api}/${todo._id}`, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ completed: checkbox.checked })
    });
    const updated = await res.json();
    if (updated.completed) title.classList.add('completed');
    else title.classList.remove('completed');
  });

  const del = document.createElement('button');
  del.textContent = 'Delete';
  del.addEventListener('click', async () => {
    await fetch(`${api}/${todo._id}`, { method: 'DELETE' });
    fetchTodos();
  });

  div.appendChild(checkbox);
  div.appendChild(title);
  div.appendChild(del);
  listEl.appendChild(div);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await fetch(api, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ title })
  });
  input.value = '';
  fetchTodos();
});

fetchTodos();
