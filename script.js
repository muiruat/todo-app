// DOM 요소 가져오기
const todoInput = document.getElementById('todoInput');
const addButton = document.getElementById('addButton');
const pendingList = document.getElementById('pendingList');
const completedList = document.getElementById('completedList');

// 로컬 스토리지에서 할 일 목록 불러오기
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 기존 데이터에 id가 없는 경우 마이그레이션
todos = todos.map(todo => {
    if (!todo.id) {
        todo.id = generateId();
    }
    return todo;
});
if (todos.length > 0) {
    saveTodos(); // 마이그레이션된 데이터 저장
}

// 고유 ID 생성
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 페이지 로드 시 할 일 목록 렌더링
function renderTodos() {
    pendingList.innerHTML = '';
    completedList.innerHTML = '';
    
    const pendingTodos = todos.filter(todo => !todo.completed);
    const completedTodos = todos.filter(todo => todo.completed);
    
    if (pendingTodos.length === 0) {
        pendingList.innerHTML = '<li class="empty-message">예정된 할 일이 없습니다.</li>';
    } else {
        pendingTodos.forEach(todo => {
            const li = createTodoItem(todo, false);
            pendingList.appendChild(li);
        });
    }
    
    if (completedTodos.length === 0) {
        completedList.innerHTML = '<li class="empty-message">완료된 할 일이 없습니다.</li>';
    } else {
        completedTodos.forEach(todo => {
            const li = createTodoItem(todo, true);
            completedList.appendChild(li);
        });
    }
}

// 할 일 항목 생성
function createTodoItem(todo, isCompleted) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isCompleted;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));
    
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;
    
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '삭제';
    deleteButton.addEventListener('click', () => deleteTodo(todo.id));
    
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    
    return li;
}

// 할 일 추가
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        alert('할 일을 입력해주세요!');
        return;
    }
    
    todos.push({
        id: generateId(),
        text: text,
        completed: false
    });
    
    saveTodos();
    todoInput.value = '';
    renderTodos();
}

// 할 일 완료 상태 토글
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

// 할 일 삭제
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

// 로컬 스토리지에 저장
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 이벤트 리스너
addButton.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 초기 렌더링
renderTodos();

