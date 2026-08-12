import "./TypeMatchup.css";
import { useGeneration } from "../../context/GenerationContext";
import { Pokemon } from "../../classes/Pokemon";
import { getMultiplier, getColor } from "../../utils/Utils";
import { gen2TypeChart, gen6TypeChart } from "../../data/TypeCharts";
import { DynamicTd } from "../DynamicTd/DynamicTd";

export const TypeMatchup = ({yourTeam, opponentTeam}: {yourTeam: (Pokemon|undefined)[], opponentTeam: (Pokemon|undefined)[]}) => {
    const {generation} = useGeneration();
    const typeChart = generation >= 6 ? gen6TypeChart : gen2TypeChart;
    
    const paddedYourTeam = Array.from({ length: 12 }, (_, i) => yourTeam[i]);
    const paddedOppTeam = Array.from({ length: 12 }, (_, i) => opponentTeam[i]);

    // calculating stab counts
    const yourStabs: Record<string, number> = {};
    const oppStabs: Record<string, number> = {};

    for (const pkmn of yourTeam) {
        if (pkmn) {
            if (pkmn.types[0]) yourStabs[pkmn.types[0]] = (yourStabs[pkmn.types[0]] || 0) + 1;
            if (pkmn.types[1]) yourStabs[pkmn.types[1]] = (yourStabs[pkmn.types[1]] || 0) + 1;
        }
    }

    for (const pkmn of opponentTeam) {
        if (pkmn) {
            if (pkmn.types[0]) oppStabs[pkmn.types[0]] = (oppStabs[pkmn.types[0]] || 0) + 1;
            if (pkmn.types[1]) oppStabs[pkmn.types[1]] = (oppStabs[pkmn.types[1]] || 0) + 1;
        }
    }

    /* Weak Counts Chart:
        * 0: +3
        * 0.125: +2.5 (special case with Thick Fat or Fluffy)
        * 0.25: +2
        * 0.5: +1
        * 1: +0
        * 2: -1
        * 4: -2
        * 8: -2.5
    */

    const yourWeaks: Record<string, number> = {};
    const oppWeaks: Record<string, number> = {};

    
    const yourChart = (
        <>
            {paddedYourTeam.map((pkmn, index) => (
                <tr key={index}>
                    <td>{pkmn?.name}</td>
                    {Object.keys(typeChart).map((type) => {
                        if (pkmn) {
                            const mult = getMultiplier(type, pkmn?.types[0], generation) *
                            getMultiplier(type, pkmn.types[1], generation); 
                            return <DynamicTd key={type} val={mult} variation={1}/>;
                        } else {
                            return <DynamicTd key={type} val={1} variation={1}/>;
                        }
                    })}
                </tr>
            ))}
            <tr>
                <td>STAB</td>
                {Object.keys(typeChart).map((type) => {
                    if (type in yourStabs) {
                        return <DynamicTd key={type} val={yourStabs[type]} variation={2}/>
                    } else {
                        return <DynamicTd key={type} val={0} variation={2}/>
                    }
                })}
            </tr>
            <tr>
                <td>WEAK</td>
            </tr>
        </>
    );

    const oppChart = (
        <>
            {paddedOppTeam.map((pkmn, index) => (
                <tr key={index}>
                    <td>{pkmn?.name}</td>
                    {Object.keys(typeChart).map((type) => {
                        if (pkmn) {
                            const mult = getMultiplier(type, pkmn?.types[0], generation) *
                            getMultiplier(type, pkmn.types[1], generation); 
                            return <DynamicTd key={type} val={mult} variation={1}/>;
                        } else {
                            return <DynamicTd key={type} val={1} variation={1}/>;
                        }
                    })}
                </tr>
            ))}
            <tr>
                <td>STAB</td>
            </tr>
            <tr>
                <td>WEAK</td>
            </tr>
        </>
    );

    return (
        <div className="type-matchup">
            <div className="tm-display">
                <table>
                    <tbody>
                        <tr>
                            <th style= {{backgroundColor: '#000080'}}>You</th>
                            {Object.keys(typeChart).map((type) => (
                                <th style={{backgroundColor: getColor(type)}} key={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</th>
                            ))}
                        </tr>
                        {yourChart}
                    </tbody>
                </table>
            </div>

            <div className="tm-display">
                <table>
                    <tbody>
                        <tr>
                            <th style={{backgroundColor: '#8b0000'}}>Opp</th>
                            {Object.keys(typeChart).map((type) => (
                                <th style={{backgroundColor: getColor(type)}} key={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</th>
                            ))}
                        </tr>
                        {oppChart}
                    </tbody>
                </table>
            </div>
        </div>    
    );
}