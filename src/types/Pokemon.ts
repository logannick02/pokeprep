export type PokemonData = {
    bst: [number, number, number, number, number, number],
    abilities: (string | null)[],
    types: (string | null)[],
    moves: string[],
    sprite: string
};

export type Pokedex = Record<string, PokemonData>;

