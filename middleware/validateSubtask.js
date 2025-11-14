/**
 * Subtask 유효성 검증 미들웨어
 * - title: 필수
 * - status: "pending" | "in-progress" | "done" 중 하나
 */
function validateSubtask(req, res, next) {
  const { title, status } = req.body;
  const errors = [];

  // title 필수 검증
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    errors.push('title is required');
  }

  // status 검증 (수정 시에만, 생성 시 기본값 사용)
  if (status !== undefined) {
    const validStatuses = ['pending', 'in-progress', 'done'];
    if (!validStatuses.includes(status)) {
      errors.push(`status must be one of: ${validStatuses.join(', ')}`);
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', '),
      time: new Date().toISOString().replace('T', ' ').substring(0, 19)
    });
  }

  next();
}

module.exports = {
  validateSubtask
};

