import { calcHp, calcStat } from "../utils/Utils";

export class Pokemon {
    nickname: string | undefined; // their nickname (can be blanl)
    name: string; // the Pokemon's name
    ability: string | undefined;
    item: string | undefined;
    types: (string | null)[];
    moves: (string | undefined)[];
    nature: string;
    evs: [number, number, number, number, number, number];
    ivs: [number, number, number, number, number, number];
    bst: [number, number, number, number, number, number];
    stats: [number, number, number, number, number, number];
    shiny: boolean;
    happiness: number;
    level: number;

    constructor(name: string, types: (string | null)[], bst: [number, number, number, number, number, number]) {
        this.name = name;
        this.types = types;
        this.moves = [];
        this.nature = "serious";
        this.evs = [0,0,0,0,0,0];
        this.ivs = [31,31,31,31,31,31];
        this.bst = bst;
        this.stats = [0,0,0,0,0,0];
        this.shiny = false;
        this.happiness = 255;
        this.level = 100;

        this.calcAllStats();
    }

    calcAllStats() {
        this.stats[0] = calcHp(this.ivs[0], this.evs[0], this.bst[0], this.level);
        // nature multiplier set to 1 for now (CHANGE)
        for (let i: number = 1; i < 6; i++) this.stats[i] = calcStat(this.ivs[i], this.evs[i], this.bst[i], 1, this.level)
    }
}