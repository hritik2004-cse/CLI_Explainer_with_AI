import dotenv from "dotenv";
import path from "path";

dotenv.config({
  quiet: true,
});

const { API_KEY } = process.env;

if (!API_KEY) {
  throw new Error("API key is not defined");
}

const env = {
  apiKey: API_KEY,
};

export default env;
