type DynamicTdProps = {
    val: number
    variation: number // 1 for total weak/resist values - 2 for total weak/stab mons
}

export const DynamicTd = ({ val, variation }: DynamicTdProps) => {
    if (typeof(variation) !== "number" || variation < 1 || variation > 2) {
        throw new Error("DynamicTd received incorrect variation");
    }

    if (variation == 1) {
        const style = val === 2 ? "#f45656" : 
        val === 4 ? "#900600" : val === 0.5 ? "#6dd96d" : val === 0.25 ? "#047304" :
        val === 0 ? "#033b03": "#434343";
        return <td style ={{backgroundColor: style}}>{val !== 1 ? val : ""}</td>
    } else if (variation == 2) {
        /*
            * stab == 0: light red
            * stab == 1: light green
            * stab == 2: yellow
            * stab == 3 or more: dark red
        */

        const style = val === 0 ? "#f45656" : val === 1 ? "#6dd96d" : val === 2 ? "#ebdf50" : "#900600";
        return <td style ={{backgroundColor: style}}>{val}</td>
    }
}