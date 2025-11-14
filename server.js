const express = require("express");
const cors = require("cors");
const app = express();

// 미들웨어 임포트
const { errorHandler } = require("./middleware/errorHandler");
const { responseFormatter } = require("./middleware/responseFormatter");
const { logger } = require("./middleware/logger");

// 라우트 임포트
const todoRoutes = require("./routes/todos");
const subtaskRoutes = require("./routes/subtasks");

// 기본 미들웨어
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// 공통 응답 포맷 미들웨어 (모든 라우트 전에 적용)
app.use(responseFormatter);

// 전역 로깅 미들웨어
app.use(logger);

// 라우트 등록
app.use("/todos", todoRoutes);
app.use("/subtasks", subtaskRoutes);

// 에러 핸들링 미들웨어 (모든 라우트 후에 적용)
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
