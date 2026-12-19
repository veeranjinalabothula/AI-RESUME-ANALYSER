import "dotenv/config";
import { connectDatabase } from "./config/database.js";
import app from "./app.js";
const port = Number(process.env.PORT) || 5000;

try {
  await connectDatabase();
  app.listen(port, () => console.info(`Resume Insight API listening on http://localhost:${port}`));
} catch (error) {
  console.error("Could not connect to MongoDB:", error.message);
  process.exitCode = 1;
}
