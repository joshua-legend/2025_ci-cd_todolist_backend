const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');
const { uuidGenerator } = require('../middleware/uuidGenerator');
const { validateTodo } = require('../middleware/validateTodo');
const {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo
} = require('../controllers/todoController');
const { validateSubtask } = require('../middleware/validateSubtask');
const {
  createSubtask,
  getSubtasksByTodoId
} = require('../controllers/subtaskController');

// 모든 라우트에 로깅 미들웨어 적용
router.use(logger);

// Todo 생성
router.post('/', uuidGenerator, validateTodo, createTodo);

// 전체 Todo 조회 (필터, 정렬, 페이지네이션 지원)
router.get('/', getAllTodos);

// 특정 Todo의 Subtask 생성 (/:todoId보다 먼저 정의)
router.post('/:todoId/subtasks', uuidGenerator, validateSubtask, createSubtask);

// 특정 Todo의 Subtask 전체 조회 (/:todoId보다 먼저 정의)
router.get('/:todoId/subtasks', getSubtasksByTodoId);

// 특정 Todo 조회
router.get('/:todoId', getTodoById);

// Todo 수정
router.put('/:todoId', validateTodo, updateTodo);

// Todo 삭제
router.delete('/:todoId', deleteTodo);

module.exports = router;

