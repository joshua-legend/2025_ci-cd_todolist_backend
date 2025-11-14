/**
 * 로깅 미들웨어
 * 요청 메서드, 경로, 시간을 로그로 출력
 */
function logger(req, res, next) {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  });
  
  console.log(`[${req.method}] ${req.path} - ${timeString}`);
  next();
}

module.exports = {
  logger
};

