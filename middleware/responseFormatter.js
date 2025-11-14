/**
 * 공통 응답 포맷 미들웨어
 * 모든 응답을 통일된 형식으로 변환
 */
function responseFormatter(req, res, next) {
  const originalJson = res.json;
  
  res.json = function(data) {
    const now = new Date();
    const timeString = now.toISOString().replace('T', ' ').substring(0, 19);
    
    // 이미 포맷된 응답인지 확인 (에러 핸들러에서 처리한 경우)
    if (data.success !== undefined) {
      return originalJson.call(this, {
        ...data,
        time: timeString
      });
    }
    
    // 성공 응답 포맷
    const formattedResponse = {
      success: true,
      message: data.message || 'Success',
      data: data.data || data,
      time: timeString
    };
    
    return originalJson.call(this, formattedResponse);
  };
  
  next();
}

module.exports = {
  responseFormatter
};

