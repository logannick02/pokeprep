import "./SpeedTiers.css";
import { Pokemon } from "../../classes/Pokemon";
import { calcStat } from "../../utils/Utils";

const speedToColor = (speed: number) => {
  const t = Math.max(0, Math.min(1, (speed - 0) / (150 - 0)));
  const hue = Math.round(t * 120);
  return `hsl(${hue}, 100%, 40%)`;
}

export const SpeedTiers = ({yourTeam, opponentTeam}: {yourTeam: (Pokemon|undefined)[], opponentTeam: (Pokemon|undefined)[]}) => {
    // add a button for + speed, as well as levels

    return (
        <div className="speed-tiers">
            <div className="speed-table">
                <table className="you">
                    <tbody>
                        <tr>
                            <th>You</th>
                            <th>Base Speed</th>
                            <th>0</th>
                            <th>252</th>
                            <th>252+</th>
                            <th>Scarf 252</th>
                            <th>Scarf 252+</th>
                        </tr>
                        {yourTeam.filter((p): p is Pokemon => p !== undefined).sort((a, b) => b.bst[5] - a.bst[5]).map((pkmn, index) => (
                            <tr key={index}>
                                <td>{pkmn.name}</td>
                                <td style={{backgroundColor: speedToColor(pkmn.bst[5])}}>{pkmn.bst[5]}</td>
                                <td>{pkmn.stats[5]}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1, 100)}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1.1, 100)}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1, 100) * 1.5 | 0}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1.1, 100) * 1.5 | 0}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="speed-table">
                <table className="opp">
                    <tbody>
                        <tr>
                            <th>Opp</th>
                            <th>Base Speed</th>
                            <th>0</th>
                            <th>252</th>
                            <th>252+</th>
                            <th>Scarf 252</th>
                            <th>Scarf 252+</th>
                        </tr>
                        {opponentTeam.filter((p): p is Pokemon => p !== undefined).sort((a, b) => b.bst[5] - a.bst[5]).map((pkmn, index) => (
                            <tr key={index}>
                                <td>{pkmn.name}</td>
                                <td>{pkmn.bst[5]}</td>
                                <td>{pkmn.stats[5]}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1, 100)}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1.1, 100)}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1, 100) * 1.5 | 0}</td>
                                <td>{calcStat(pkmn.ivs[5], 252, pkmn.bst[5], 1.1, 100) * 1.5 | 0}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}