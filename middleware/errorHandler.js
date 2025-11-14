/**
 * 에러 핸들링 미들웨어
 * 모든 에러를 500으로 처리하고 통일된 형식으로 응답
 */
function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  const now = new Date();
  const timeString = now.toISOString().replace('T', ' ').substring(0, 19);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    time: timeString
  });
}

module.exports = {
  errorHandler
};

