import "server-only";
import { readFile } from "fs/promises";
import path from "path";

export async function jsonReader() {
  const filePath = path.join(process.cwd(), "src/json/data.json");
  const jsonString = await readFile(filePath, "utf-8");
  return JSON.parse(jsonString);
}