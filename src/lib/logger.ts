import fs from "fs";
import path from "path";

export function generateLogs(filename: string, message: unknown): void {
  try {
    const logsDir = path.join(process.cwd(), "logs");
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    const filePath = path.join(logsDir, `${filename}.txt`);
    const now = new Date().toISOString().replace("T", " ").slice(0, 19);
    const entry = `\n\nType : ${filePath}\nMessage : ${JSON.stringify(message)}\nlogged at : ${now}\n=======================================================`;
    fs.appendFileSync(filePath, entry, "utf8");
  } catch (err) {
    console.error("Failed to write log:", err);
  }
}

