// 메모리 배열로 Todo 데이터 관리
let todos = [];

/**
 * 모든 Todo 조회
 */
function getAllTodos() {
  return todos;
}

/**
 * ID로 Todo 조회
 */
function getTodoById(id) {
  return todos.find(todo => todo.id === id);
}

/**
 * Todo 생성
 */
function createTodo(todoData) {
  const now = new Date().toISOString();
  const todo = {
    id: todoData.id,
    title: todoData.title,
    description: todoData.description || '',
    status: todoData.status || 'pending',
    dueDate: todoData.dueDate,
    createdAt: now,
    updatedAt: now
  };
  todos.push(todo);
  return todo;
}

/**
 * Todo 수정
 */
function updateTodo(id, updateData) {
  const todoIndex = todos.findIndex(todo => todo.id === id);
  if (todoIndex === -1) {
    return null;
  }

  const updatedTodo = {
    ...todos[todoIndex],
    ...updateData,
    id: todos[todoIndex].id, // ID는 변경 불가
    updatedAt: new Date().toISOString()
  };

  todos[todoIndex] = updatedTodo;
  return updatedTodo;
}

/**
 * Todo 삭제
 */
function deleteTodo(id) {
  const todoIndex = todos.findIndex(todo => todo.id === id);
  if (todoIndex === -1) {
    return false;
  }

  todos.splice(todoIndex, 1);
  return true;
}

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};

