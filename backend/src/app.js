import express from "express";
import cors from "cors";
import helmet from "helmet";
import testRoutes from "./routes/test.routes.js";


const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Office Task Management API",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is running successfully",
    timestamp: new Date().toISOString(),
  });
});



app.use("/api/auth", authRoutes);



// Authentication routes
app.use("/api/auth", authRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

export default app;


