const {
  getAllTodos: getAllTodosModel,
  getTodoById: getTodoByIdModel,
  createTodo: createTodoModel,
  updateTodo: updateTodoModel,
  deleteTodo: deleteTodoModel
} = require('../models/todoModel');
const {
  getSubtasksByTodoId,
  deleteSubtasksByTodoId
} = require('../models/subtaskModel');

/**
 * Todo 생성
 */
function createTodo(req, res, next) {
  try {
    const { id, title, description, status, dueDate } = req.body;
    
    const todo = createTodoModel({
      id,
      title,
      description,
      status: status || 'pending',
      dueDate
    });

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 전체 Todo 조회 (필터, 정렬, 페이지네이션 지원)
 */
function getAllTodos(req, res, next) {
  try {
    let todos = getAllTodosModel();

    // 필터: status
    if (req.query.status) {
      todos = todos.filter(todo => todo.status === req.query.status);
    }

    // 필터: dueDate
    if (req.query.dueDate) {
      todos = todos.filter(todo => todo.dueDate === req.query.dueDate);
    }

    // 정렬: sort=latest (createdAt 기준 내림차순)
    if (req.query.sort === 'latest') {
      todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    // 페이지네이션
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || todos.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedTodos = todos.slice(startIndex, endIndex);

    res.status(200).json({
      success: true,
      message: 'Todos retrieved successfully',
      data: {
        todos: paginatedTodos,
        total: todos.length,
        page,
        limit,
        totalPages: Math.ceil(todos.length / limit)
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * 특정 Todo 조회 (진행률 계산 포함)
 */
function getTodoById(req, res, next) {
  try {
    const { todoId } = req.params;
    const todo = getTodoByIdModel(todoId);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    // Subtask 진행률 계산
    const subtasks = getSubtasksByTodoId(todoId);
    let progress = '0%';
    
    if (subtasks.length > 0) {
      const completedCount = subtasks.filter(st => st.status === 'done').length;
      const percentage = Math.round((completedCount / subtasks.length) * 100);
      progress = `${percentage}%`;
    }

    res.status(200).json({
      success: true,
      message: 'Todo retrieved successfully',
      data: {
        ...todo,
        progress
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Todo 수정
 */
function updateTodo(req, res, next) {
  try {
    const { todoId } = req.params;
    const updateData = req.body;

    const updatedTodo = updateTodoModel(todoId, updateData);

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: updatedTodo
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Todo 삭제 (연결된 Subtask도 함께 삭제)
 */
function deleteTodo(req, res, next) {
  try {
    const { todoId } = req.params;
    const deleted = deleteTodoModel(todoId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
        time: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    // 연결된 모든 Subtask 삭제
    deleteSubtasksByTodoId(todoId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};

