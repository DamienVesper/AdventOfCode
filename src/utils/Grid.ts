export class Grid<T> {
    constructor(public grid: T[][]) {}

    checkGridSquare(x: number, y: number, value: T): number {
        let res = 0;
        for (let s = this.grid.length - 1 - Math.max(x, y); s > 0; s--) {
            if (
                this.grid[y][x] === value &&
                this.grid[y + s][x] === value &&
                this.grid[y][x + s] === value &&
                this.grid[y + s][x + s] === value
            ) {
                res++;
            }
        }

        return res;
    }

    checkSquares(value: T): number {
        let res = 0;

        const tests: Array<Record<"x" | "y", number>> = [];
        for (let i = 0; i < this.grid.length; i++) {
            for (let j = 0; j < this.grid[0].length; j++) {
                if (this.grid[i][j] === value) tests.push({ x: j, y: i });
            }
        }

        for (const p1 of tests) {
            for (const p2 of tests) {
                const sx = p2.x - p1.x;
                const sy = p2.y - p1.y;

                if (sx <= 0 || sy < 0) continue;

                if (this.grid[p1.y + sx]?.[p1.x - sy] === value && this.grid[p2.y + sx]?.[p2.x - sy] === value) {
                    res++;
                }
            }
        }

        return res;
    }
}
