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
    part: 2,
    parse(input) {
        return input.split("\n").map(x => x.split(""));
    },
    run(grid) {
        let res = [];
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                for (const dir of DIRS) {
                    const query = util.searchForWord(grid, `MAS`, j, i, dir[0], dir[1]);
                    if (query && dir[0] !== 0 && dir[1] !== 0) res.push({ dir, center: query });
                }
            }
        }

        let ans = 0;
        const resCopy = new Array(...res);

        for (const hit of resCopy) {
            if (hit.dir[0] === 0 || hit.dir[1] === 0) continue;

            const centers = res.filter(
                x => x.center[0] === hit.center[0] && x.center[1] === hit.center[1] && x.dir[0] !== 0 && x.dir[1] !== 0
            );

            res = res.filter(x => !(x.center[0] === hit.center[0] && x.center[1] === hit.center[1]));
            if (centers.length > 1) ans++;
        }

        return ans;
    }
});
