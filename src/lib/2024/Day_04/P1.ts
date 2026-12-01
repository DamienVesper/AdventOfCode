import { Solution } from "#utils/Solution.ts";
import { util } from "#utils/util.ts";

const DIRS = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [1, -1],
    [1, 0],
    [1, 1],
    [0, -1],
    [0, 1]
];

export default new Solution({
    year: 2024,
    day: 4,
    part: 1,
    parse(input) {
        return input.split("\n").map(x => x.split(""));
    },
    run(grid) {
        let ans = 0;
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                for (const dir of DIRS) {
                    if (util.searchForWord(grid, `XMAS`, j, i, dir[0], dir[1])) ans++;
                }
            }
        }

        return ans;
    }
});
