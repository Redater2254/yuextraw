const express = require("express");
const cors = require("cors");
const path = require("path");
const { extractInstagramNicknames } = require("./scraper");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ============================================================
// GET /api/extract/stream — SSE를 통한 실시간 진행 상황 중계
// ============================================================
app.get("/api/extract/stream", async (req, res) => {
  const { url } = req.query;

  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "URL이 누락되었습니다." });
  }

  // SSE 헤더 설정
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  console.log(`\n[EXTRACT] 노드 Playwright 스크레이퍼 실행 (SSE): ${url}`);

  try {
    const resultData = await extractInstagramNicknames(url, (count) => {
      // 진행 상황 전송
      res.write(`data: ${JSON.stringify({ type: "progress", count })}\n\n`);
    });

    if (resultData && resultData.length > 0) {
      const formattedData = resultData.map(name => ({
        username: name,
        text: "",
        profilePic: ""
      }));
      res.write(`data: ${JSON.stringify({ type: "done", data: formattedData, total: formattedData.length })}\n\n`);
    } else {
      res.write(`data: ${JSON.stringify({ type: "error", message: "추출된 결과가 없습니다." })}\n\n`);
    }
  } catch (err) {
    console.error("[EXTRACT ERROR]", err.message);
    res.write(`data: ${JSON.stringify({ type: "error", message: err.message })}\n\n`);
  } finally {
    res.end();
  }
});

// 기존 호환성 유지용 POST
app.post("/api/extract", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL이 누락되었습니다." });

  try {
    const result = await extractInstagramNicknames(url);
    res.json({
      success: true,
      data: result.map(name => ({ username: name, text: "", profilePic: "" })),
      total: result.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/status", (req, res) => {
  res.json({ connected: true });
});

app.listen(PORT, () => {
  console.log(`\n🚀 서버 실행 중: http://localhost:${PORT}\n`);
});
