import { connectDatabase } from "../server/src/config/database.js";
import app from "../server/src/app.js";

export const config = { api: { bodyParser: false } };

let databaseReady;

export default async function handler(request, response) {
  databaseReady ??= connectDatabase();
  await databaseReady;
  app(request, response);
}
