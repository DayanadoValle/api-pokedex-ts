import type { PokemonResumo } from "../models/Pokemon.js";

// Formata um Pokémon para exibição no terminal
export function formatarPokemon(pokemon: PokemonResumo): string {
  const tipos = pokemon.tipos.join(", ");
  return `#${pokemon.id} - ${pokemon.nome} | Tipos: ${tipos} | Altura: ${pokemon.altura} | Peso: ${pokemon.peso} | HP: ${pokemon.hp} | ATK: ${pokemon.ataque} | DEF: ${pokemon.defesa}`;
}

// Formata mensagem de sucesso
export function mensagemOk(msg: string): string {
  return `[OK] ${msg}`;
}

// Formata mensagem de aviso
export function mensagemAviso(msg: string): string {
  return `[AVISO] ${msg}`;
}

// Formata mensagem de erro
export function mensagemErro(msg: string): string {
  return `[ERRO] ${msg}`;
}


