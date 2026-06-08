import { promises as fs } from "node:fs";
import type { PokemonResumo } from "../models/Pokemon.js";
import { LocalBoxError } from "../models/CustomErrors.js";

const ARQUIVO = "pc_box.json";

// Lê o catálogo do arquivo JSON
export async function lerCatalogo(): Promise<PokemonResumo[]> {
  try {
    const conteudo = await fs.readFile(ARQUIVO, "utf-8");
    return JSON.parse(conteudo) as PokemonResumo[];
  } catch {
    // Se o arquivo não existe ainda, retorna array vazio
    return [];
  }
}

// Salva o catálogo no arquivo JSON
export async function salvarCatalogo(catalogo: PokemonResumo[]): Promise<void> {
  try {
    await fs.writeFile(ARQUIVO, JSON.stringify(catalogo, null, 2), "utf-8");
  } catch (erro) {
    throw new LocalBoxError("Não foi possível salvar o catálogo.");
  }
}
