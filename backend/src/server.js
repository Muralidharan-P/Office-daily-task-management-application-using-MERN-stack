import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  if (
    !process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 32
  ) {
    console.error("A strong JWT_SECRET is required");
    process.exit(1);
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Office Task Management Backend");
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("--------------------------------");
  });
};

startServer();