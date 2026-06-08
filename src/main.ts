console.log("API pokémon iniciada!!");

import { buscarPokemon } from "./services/PokeApiService.js";
import { CatalogoPokemon } from "./controllers/TerminalController.js";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

async function main(): Promise<void> {
  const catalogo = new CatalogoPokemon();
  await catalogo.inicializar(); // Carrega os dados salvos via BoxService

  const rl = readline.createInterface({ input, output });
  let rodando = true;

  // Dicionário de ações que elimina a necessidade de cascata de 'if' ou 'switch'
  const acoes: Record<string, () => Promise<void>> = {
    "1": async () => {
      const entrada = (await rl.question("\nDigite o nome ou ID do Pokémon: "))
        .trim()
        .toLowerCase();
      if (!entrada) throw new Error("Entrada inválida.");

      const pokemon = await buscarPokemon(entrada);
      if (!pokemon) return; // O próprio buscarPokemon já cuida de registrar o erro da API

      await catalogo.adicionar(pokemon);
    },
    "2": async () => catalogo.listar(),
    "3": async () => {
      const id = parseInt(
        await rl.question("\nDigite o ID para remover: "),
        10,
      );
      if (isNaN(id)) throw new Error("O ID precisa ser um número válido.");

      await catalogo.remover(id);
    },
    "4": async () => {
      console.log("\n --- Estatísticas do Catálogo ---");
      console.log(
        ` Todos têm nome válido? ${catalogo.todosTemNome() ? "Sim" : "Não"}`,
      );
      console.log(` Peso total acumulado: ${catalogo.pesoTotal()}`);

      const tipo = (
        await rl.question("Deseja filtrar os nomes por qual tipo?: ")
      )
        .trim()
        .toLowerCase();
      const filtrados = catalogo.filtrarPorTipo(tipo);
      console.log(
        ` Pokémon do tipo [${tipo}]: ${filtrados.map((p) => p.nome).join(", ") || "Nenhum"}`,
      );
    },
    "5": async () => {
      console.log("\nSaindo da Pokédex... Até mais! ");
      rodando = false;
    },
  };

  while (rodando) {
    console.log("\n" + "═".repeat(40));
    console.log("         Pokédex TypeScript  ");
    console.log("═".repeat(40));
    console.log(
      "1. Adicionar Pokémon (PokeAPI)\n2. Listar Catálogo\n3. Remover Pokémon\n4. Ver Estatísticas & Filtros\n5. Sair",
    );
    console.log("═".repeat(40));

    const opcao = (await rl.question("Escolha uma opção (1-5): ")).trim();

    try {
      // Tenta executar a função mapeada para a string digitada.
      // Se digitar algo fora de '1' a '5', estoura erro nativo capturado pelo catch.
      await acoes[opcao]();
    } catch (erro: any) {
      console.log(`\n Erro: ${erro.message || "Opção inválida!"}`);
    }

    // Mantém a tela pausada para leitura caso o usuário não decida sair
    if (opcao !== "5") {
      await rl.question("\nPressione [ENTER] para voltar ao menu...");
    }
  }

  rl.close();
}

main().catch((erro: unknown) => {
  console.error("[FATAL] Erro inesperado:", erro);
  process.exit(1);
});
