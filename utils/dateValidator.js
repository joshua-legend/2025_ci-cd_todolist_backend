/**
 * 날짜 형식 검증 유틸리티
 * YYYY-MM-DD 형식인지 확인
 */
function isValidDateFormat(dateString) {
  if (!dateString || typeof dateString !== 'string') {
    return false;
  }

  // YYYY-MM-DD 형식 정규식
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return false;
  }

  // 실제 유효한 날짜인지 확인
  const date = new Date(dateString);
  const [year, month, day] = dateString.split('-').map(Number);
  
  return (
    date.getFullYear() === year &&
    date.getMonth() + 1 === month &&
    date.getDate() === day
  );
}

module.exports = {
  isValidDateFormat
};

