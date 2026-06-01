import "dotenv/config";
import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin(origin, callback) {
      const allowedOrigin = process.env.FRONTEND_URL;
      const isLocalVite = !origin || /^http:\/\/localhost:517\d$/.test(origin);

      if ((allowedOrigin && origin === allowedOrigin) || (!allowedOrigin && isLocalVite)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    }
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Ban Hoc 5 Phut API" });
});

app.use("/api", aiRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    error: "AI đang hơi bận một chút. Em vẫn có thể ôn lại phần quy đồng mẫu số trước nhé!"
  });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
