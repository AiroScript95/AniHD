import os from "os";
import { promises as fs } from "fs";

export function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
}

export async function salvarJson(nome, desc) {
  let data = [];
  const status = "analisando...";
  try {
    const conteudo = await fs.readFile("database/database.json", "utf-8");
    data = JSON.parse(conteudo);
  } catch {}
  data.push({ Anime: nome, Descricao: desc, Status: status });
  await fs.writeFile("database/database.json", JSON.stringify(data, null, 2));
}
