import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2024,
    day: 6,
    part: 1,
    parse(input) {
        return input.split("\n").map(x => x.split(""));
    },
    run(grid) {
        let x = 0;
        let y = 0;

        let dir = [0, -1];

        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                if (grid[i][j] === `^`) {
                    x = j;
                    y = i;
                    break;
                }
            }
        }

        grid[y][x] = `X`;

        while (x >= 0 && y >= 0 && x < grid[0].length && y < grid.length) {
            const newPos = [x + dir[0], y + dir[1]];
            if (newPos[0] < 0 || newPos[1] < 0 || newPos[0] >= grid[0].length || newPos[1] >= grid.length) break;
            if (grid[newPos[1]][newPos[0]] === `#`) {
                if (dir[0] === 0 && dir[1] === -1) dir = [1, 0];
                else if (dir[0] === 1 && dir[1] === 0) dir = [0, 1];
                else if (dir[0] === 0 && dir[1] === 1) dir = [-1, 0];
                else if (dir[0] === -1 && dir[1] === 0) dir = [0, -1];
            } else {
                x += dir[0];
                y += dir[1];

                grid[newPos[1]][newPos[0]] = `X`;
            }
        }

        return grid.map(x => x.filter(x => x === `X`).length).reduce((a, b) => a + b);
    }
});
