const list = document.querySelector('#tasks');
const status = document.querySelector('#status');
const error = document.querySelector('#error');
const addForm = document.querySelector('#add');
let tasks = [];

async function api(path, method = 'GET', body) {
  const response = await fetch(path, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    error.textContent = data.error;
    throw new Error(data.error);
  }
  error.textContent = '';
  return data;
}

function button(text, onClick) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = text;
  element.addEventListener('click', onClick);
  return element;
}

function row(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = task.done;
  box.addEventListener('change', async () => {
    Object.assign(task, await api(`/api/tasks/${task.id}`, 'PATCH', { done: box.checked }));
    render();
  });
  const title = document.createElement('span');
  title.textContent = task.title;
  label.append(box, title);

  const edit = button('Edit', () => {
    const form = document.createElement('form');
    const input = document.createElement('input');
    input.value = task.title;
    input.setAttribute('aria-label', 'Task title');
    const save = document.createElement('button');
    save.textContent = 'Save';
    form.append(input, save);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      Object.assign(task, await api(`/api/tasks/${task.id}`, 'PATCH', { title: input.value }));
      render();
    });
    item.replaceChildren(form);
    input.focus();
  });
  const remove = button('Delete', async () => {
    await api(`/api/tasks/${task.id}`, 'DELETE');
    tasks = tasks.filter((t) => t !== task);
    render();
  });

  item.append(label, edit, remove);
  return item;
}

function render() {
  list.replaceChildren(...tasks.map(row));
  status.textContent = tasks.length ? '' : 'No tasks yet';
  const left = tasks.filter((t) => !t.done).length;
  document.querySelector('#left').textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
}

addForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = addForm.elements.title.value;
  // Clear now, so a slow server cannot wipe the next title while you type it.
  addForm.reset();
  // One save at a time, so tasks are listed in the order you added them.
  const submit = addForm.querySelector('button');
  submit.disabled = true;
  try {
    tasks.push(await api('/api/tasks', 'POST', { title }));
    render();
  } finally {
    submit.disabled = false;
  }
});

document.querySelector('#logout').addEventListener('click', async () => {
  await api('/api/logout', 'POST');
  location.assign('/');
});

// A short, deliberate delay so you can see Playwright wait on its own.
// "Add task" stays disabled until the list has loaded, like many real apps.
setTimeout(async () => {
  document.querySelector('#user').textContent = `Signed in as ${(await api('/api/me')).email}`;
  tasks = await api('/api/tasks');
  render();
  addForm.querySelector('button').disabled = false;
}, 500);
