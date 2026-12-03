import { Grid } from "#utils/Grid.ts";
import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2026,
    day: 3,
    part: 2,
    parse(input) {
        return input.split("\n").map(x => x.split(""));
    },
    run(data) {
        const grid = new Grid(data);
        return grid.checkSquares("#");
    }
});
