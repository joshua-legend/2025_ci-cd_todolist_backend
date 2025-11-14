const {
  getSubtaskById: getSubtaskByIdModel,
  getSubtasksByTodoId: getSubtasksByTodoIdModel,
  createSubtask: createSubtaskModel,
  updateSubtask: updateSubtaskModel,
  deleteSubtask: deleteSubtaskModel
} = require('../models/subtaskModel');
const {
  getTodoById: getTodoByIdModel,
  updateTodo: updateTodoModel
} = require('../models/todoModel');

/**
 * Subtask 생성
 */
function createSubtask(req, res, next) {
  try {
    const { todoId } = req.params;
    
    // todoId 존재 확인
    const todo = getTodoByIdModel(todoId);
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    const { id, title, status } = req.body;
    
    const subtask = createSubtaskModel({
      id,
      todoId,
      title,
      status: status || 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Subtask created successfully',
      data: subtask
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 특정 Todo의 Subtask 전체 조회
 */
function getSubtasksByTodoId(req, res, next) {
  try {
    const { todoId } = req.params;
    
    // todoId 존재 확인
    const todo = getTodoByIdModel(todoId);
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    const subtasks = getSubtasksByTodoIdModel(todoId);

    res.status(200).json({
      success: true,
      message: 'Subtasks retrieved successfully',
      data: subtasks
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 특정 Subtask 조회
 */
function getSubtaskById(req, res, next) {
  try {
    const { subtaskId } = req.params;
    const subtask = getSubtaskByIdModel(subtaskId);

    if (!subtask) {
      return res.status(404).json({
        success: false,
        message: 'Subtask not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    res.status(200).json({
      success: true,
      message: 'Subtask retrieved successfully',
      data: subtask
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Subtask 수정 (자동 상태 변경 로직 포함)
 */
function updateSubtask(req, res, next) {
  try {
    const { subtaskId } = req.params;
    const updateData = req.body;

    const updatedSubtask = updateSubtaskModel(subtaskId, updateData);

    if (!updatedSubtask) {
      return res.status(404).json({
        success: false,
        message: 'Subtask not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    // 자동 상태 변경 로직: 모든 Subtask가 done이면 Todo도 done으로 변경
    const todoId = updatedSubtask.todoId;
    const allSubtasks = getSubtasksByTodoIdModel(todoId);
    
    if (allSubtasks.length > 0) {
      const allDone = allSubtasks.every(st => st.status === 'done');
      if (allDone) {
        updateTodoModel(todoId, { status: 'done' });
      }
    }

    res.status(200).json({
      success: true,
      message: 'Subtask updated successfully',
      data: updatedSubtask
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Subtask 삭제
 */
function deleteSubtask(req, res, next) {
  try {
    const { subtaskId } = req.params;
    const deleted = deleteSubtaskModel(subtaskId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Subtask not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createSubtask,
  getSubtasksByTodoId,
  getSubtaskById,
  updateSubtask,
  deleteSubtask
};

