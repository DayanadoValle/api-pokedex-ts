import type { PokemonApiResponse, PokemonResumo } from "../models/Pokemon.js";
import { APIError } from "../models/CustomErrors.js";
import { mensagemErro, mensagemOk } from "../utils/textFormatters.js";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

// Extrai o valor de um stat pelo nome
function extrairStat(
  stats: PokemonApiResponse["stats"],
  nomeStat: string,
): number {
  const encontrado = stats.find((s) => s.stat.name === nomeStat);
  return encontrado?.base_stat ?? 0;
}

// Busca um Pokémon na PokeAPI por nome ou ID
export async function buscarPokemon(
  nomeOuId: string,
): Promise<PokemonResumo | null> {
  const url = `${BASE_URL}/${nomeOuId.toLowerCase().trim()}`;

  try {
    const resposta = await fetch(url);

    if (resposta.status === 404) {
      throw new APIError(`Pokémon não encontrado: ${nomeOuId}`);
    }

    if (!resposta.ok) {
      throw new APIError(
        `Erro ao buscar Pokémon: ${nomeOuId} (status ${resposta.status})`,
      );
    }

    const dados = (await resposta.json()) as PokemonApiResponse;

    // RF06 - Mapear retorno da API para objeto simplificado
    const tipos = dados.types.map((item) => item.type.name); // map - RF11
    const hp = extrairStat(dados.stats, "hp");
    const ataque = extrairStat(dados.stats, "attack");
    const defesa = extrairStat(dados.stats, "defense");

    const pokemon: PokemonResumo = {
      id: dados.id,
      nome: dados.name,
      tipos,
      altura: dados.height,
      peso: dados.weight,
      hp,
      ataque,
      defesa,
    };

    console.log(mensagemOk(`Pokémon encontrado: ${pokemon.nome}`));
    return pokemon;
  } catch (erro) {
    if (erro instanceof APIError) {
      console.log(mensagemErro(erro.message));
    } else {
      console.log(mensagemErro("Não foi possível buscar o Pokémon."));
    }
    return null;
  }
}
