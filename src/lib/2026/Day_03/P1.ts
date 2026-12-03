import { Grid } from "#utils/Grid.ts";
import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2026,
    day: 3,
    part: 1,
    parse(input) {
        return input.split("\n").map(x => x.split(""));
    },
    run(data) {
        const grid = new Grid(data);
        let ans = 0;

        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < data[0].length; j++) {
                ans += grid.checkGridSquare(j, i, "#");
            }
        }

        return ans;
    }
});
