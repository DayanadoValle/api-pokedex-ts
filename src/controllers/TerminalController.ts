import type { PokemonResumo } from "../models/Pokemon.js";
import { lerCatalogo, salvarCatalogo } from "../services/BoxService.js";
import {
  formatarPokemon,
  mensagemOk,
  mensagemAviso,
} from "../utils/textFormatters.js";

// RF12 - Classe principal do catálogo com atributos, métodos e modificadores de acesso
export class CatalogoPokemon {
  private pokemons: PokemonResumo[] = [];

  // Carrega catálogo do arquivo JSON ao iniciar
  async inicializar(): Promise<void> {
    this.pokemons = await lerCatalogo();
    console.log(
      `[INFO] Catálogo carregado com ${this.pokemons.length} Pokémon(s).`,
    );
  }

  // RF08 - Adicionar Pokémon (sem duplicatas)
  async adicionar(pokemon: PokemonResumo): Promise<void> {
    // some - RF11: verifica duplicidade
    const jaExiste = this.pokemons.some((p) => p.id === pokemon.id);

    if (jaExiste) {
      console.log(mensagemAviso(`${pokemon.nome} já está no catálogo.`));
      return;
    }

    this.pokemons.push(pokemon);
    await salvarCatalogo(this.pokemons);
    console.log(mensagemOk(`${pokemon.nome} adicionado ao catálogo.`));
  }

  // RF09 - Listar catálogo
  listar(): void {
    if (this.pokemons.length === 0) {
      console.log(mensagemAviso("Catálogo vazio."));
      return;
    }

    console.log("\n📋 Catálogo atual:");
    console.log("─".repeat(70));

    // forEach - RF11: percorre e exibe cada Pokémon
    this.pokemons.forEach((pokemon) => {
      console.log(formatarPokemon(pokemon));
    });

    console.log("─".repeat(70));
    console.log(`Total: ${this.pokemons.length} Pokémon(s)\n`);
  }

  // RF10 - Remover Pokémon por ID
  async remover(id: number): Promise<void> {
    // find - RF11: verifica se existe
    const encontrado = this.pokemons.find((p) => p.id === id);

    if (!encontrado) {
      console.log(mensagemAviso("Nenhum Pokémon encontrado com esse ID."));
      return;
    }

    // filter - RF11: remove o Pokémon
    this.pokemons = this.pokemons.filter((p) => p.id !== id);
    await salvarCatalogo(this.pokemons);
    console.log(
      mensagemOk(`Pokémon #${id} (${encontrado.nome}) removido do catálogo.`),
    );
  }

  // Busca um Pokémon no catálogo pelo nome
  buscarNoCatalogo(nome: string): PokemonResumo | undefined {
    return this.pokemons.find((p) => p.nome === nome.toLowerCase());
  }

  // Filtra Pokémon por tipo
  filtrarPorTipo(tipo: string): PokemonResumo[] {
    return this.pokemons.filter((p) =>
      p.tipos.some((t) => t === tipo.toLowerCase()),
    );
  }

  // every - RF11: verifica se todos os Pokémon têm nome válido
  todosTemNome(): boolean {
    return this.pokemons.every((p) => p.nome.length > 0);
  }

  // reduce - RF11: calcula peso total do catálogo
  pesoTotal(): number {
    return this.pokemons.reduce((total, p) => total + p.peso, 0);
  }

  get total(): number {
    return this.pokemons.length;
  }
}
