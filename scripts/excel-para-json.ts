/**
 * Script para converter Excel para JSON
 * Uso: npx ts-node scripts/excel-para-json.ts <caminho-do-ficheiro.xlsx>
 *
 * Estrutura esperada do Excel:
 * | id | pt | en | categoria | exemplo | nivel |
 */

import * as XLSX from "xlsx";
import * as fs from "fs";
import * as path from "path";

const ficheiro = process.argv[2];

if (!ficheiro) {
  console.error("Uso: npx ts-node scripts/excel-para-json.ts <ficheiro.xlsx>");
  process.exit(1);
}

const workbook = XLSX.readFile(ficheiro);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

const dados = XLSX.utils.sheet_to_json(sheet);

// Normalizar colunas (case insensitive, sem espaços)
const palavras = dados.map((row: any, index: number) => {
  const normalizar = (obj: any) =>
    Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k.toLowerCase().trim(), v])
    );
  const r = normalizar(row);

  return {
    id: r.id || `palavra-${index + 1}`,
    pt: r.pt || r.portugues || r["português"] || "",
    en: r.en || r.ingles || r["inglês"] || r.english || "",
    categoria: r.categoria || r.category || "geral",
    exemplo: r.exemplo || r.example || "",
    nivel: r.nivel || r["nível"] || r.level || "iniciante",
  };
});

const saida = path.join(process.cwd(), "data", "palavras.json");
fs.writeFileSync(saida, JSON.stringify(palavras, null, 2), "utf-8");

console.log(`✅ ${palavras.length} palavras exportadas para ${saida}`);
