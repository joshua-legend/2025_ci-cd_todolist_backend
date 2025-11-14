// 메모리 배열로 Subtask 데이터 관리
let subtasks = [];

/**
 * 모든 Subtask 조회
 */
function getAllSubtasks() {
  return subtasks;
}

/**
 * ID로 Subtask 조회
 */
function getSubtaskById(id) {
  return subtasks.find(subtask => subtask.id === id);
}

/**
 * 특정 Todo의 모든 Subtask 조회
 */
function getSubtasksByTodoId(todoId) {
  return subtasks.filter(subtask => subtask.todoId === todoId);
}

/**
 * Subtask 생성
 */
function createSubtask(subtaskData) {
  const now = new Date().toISOString();
  const subtask = {
    id: subtaskData.id,
    todoId: subtaskData.todoId,
    title: subtaskData.title,
    status: subtaskData.status || 'pending',
    createdAt: now,
    updatedAt: now
  };
  subtasks.push(subtask);
  return subtask;
}

/**
 * Subtask 수정
 */
function updateSubtask(id, updateData) {
  const subtaskIndex = subtasks.findIndex(subtask => subtask.id === id);
  if (subtaskIndex === -1) {
    return null;
  }

  const updatedSubtask = {
    ...subtasks[subtaskIndex],
    ...updateData,
    id: subtasks[subtaskIndex].id, // ID는 변경 불가
    todoId: subtasks[subtaskIndex].todoId, // todoId는 변경 불가
    updatedAt: new Date().toISOString()
  };

  subtasks[subtaskIndex] = updatedSubtask;
  return updatedSubtask;
}

/**
 * Subtask 삭제
 */
function deleteSubtask(id) {
  const subtaskIndex = subtasks.findIndex(subtask => subtask.id === id);
  if (subtaskIndex === -1) {
    return false;
  }

  subtasks.splice(subtaskIndex, 1);
  return true;
}

/**
 * 특정 Todo의 모든 Subtask 삭제
 */
function deleteSubtasksByTodoId(todoId) {
  subtasks = subtasks.filter(subtask => subtask.todoId !== todoId);
}

module.exports = {
  getAllSubtasks,
  getSubtaskById,
  getSubtasksByTodoId,
  createSubtask,
  updateSubtask,
  deleteSubtask,
  deleteSubtasksByTodoId
};

