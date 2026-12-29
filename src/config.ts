import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.env",
);

dotenv.config({
  path: envPath,
  quiet: true,
});

const { GEMINI_API_KEY } = process.env;

if (!GEMINI_API_KEY) {
  throw new Error("API key is not defined");
}

const env = {
  apiKey: GEMINI_API_KEY,
};

export default env;
