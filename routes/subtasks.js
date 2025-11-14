const express = require('express');
const router = express.Router();
const { logger } = require('../middleware/logger');
const { validateSubtask } = require('../middleware/validateSubtask');
const {
  getSubtaskById,
  updateSubtask,
  deleteSubtask
} = require('../controllers/subtaskController');

// 모든 라우트에 로깅 미들웨어 적용
router.use(logger);

// 특정 Subtask 조회
router.get('/:subtaskId', getSubtaskById);

// Subtask 수정
router.put('/:subtaskId', validateSubtask, updateSubtask);

// Subtask 삭제
router.delete('/:subtaskId', deleteSubtask);

module.exports = router;

