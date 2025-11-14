const { v4: uuidv4 } = require('uuid');

/**
 * UUID 자동 생성 미들웨어
 * POST 요청 시 req.body.id에 UUID 자동 부여
 */
function uuidGenerator(req, res, next) {
  if (req.method === 'POST' && !req.body.id) {
    req.body.id = uuidv4();
  }
  next();
}

module.exports = {
  uuidGenerator
};

