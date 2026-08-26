// ===== 요소 참조 =====
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// localStorage에 저장할 때 사용할 키
const STORAGE_KEY = 'todos';

// 메모 목록 배열 ({ id, text } 형태), localStorage에서 불러와서 초기화
let todos = loadTodos();

// ===== localStorage 불러오기/저장하기 =====
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// ===== 화면에 목록 그리기 =====
function renderTodos() {
  list.innerHTML = '';

  // 메모가 하나도 없을 때 안내 문구 표시
  if (todos.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-message';
    empty.textContent = '아직 할 일이 없어요 🌱';
    list.appendChild(empty);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '🗑️';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// ===== 메모 추가 =====
function addTodo() {
  const text = input.value.trim();

  // 빈 문자열은 추가하지 않음
  if (text === '') {
    return;
  }

  todos.push({
    id: Date.now(), // 고유 id로 현재 시각(ms) 사용
    text: text,
  });

  saveTodos();
  renderTodos();

  input.value = '';
  input.focus();
}

// ===== 메모 삭제 =====
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

// ===== 이벤트 등록 =====
addBtn.addEventListener('click', addTodo);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// ===== 초기 렌더링 =====
renderTodos();
