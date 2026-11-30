import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Office Task Management Backend");
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("--------------------------------");
});