import { Solution } from "#utils/Solution.ts";

class Bingo {
    called: number[] = [];
    boards: Board[] = [];
    winners: Board[] = [];

    callNum(num: number): number | null {
        this.called.push(num);
        for (const board of [...this.boards.values()]) {
            board.apply(num);
            if (board.bingo && !this.winners.includes(board)) this.winners.push(board);
        }

        if (this.winners.length === this.boards.length) {
            return this.calculateWinner();
        } else return null;
    }

    calculateWinner(): number {
        const board = this.winners[this.winners.length - 1];
        const result = board.unpicked.reduce((a, b) => a + b) * this.called[this.called.length - 1];

        return result;
    }
}

class Board {
    bingo = false;
    called: number[] = [];
    unpicked: number[];

    constructor(public data: number[][]) {
        this.bingo = false;
        this.unpicked = ([] as number[]).concat(...this.data);
    }

    lookup(num: number): [number, number] | undefined {
        const nums = ([] as number[]).concat(...this.data);
        if (!nums.includes(num)) return undefined;

        for (let i = 0; i < 5; i++) {
            for (let j = 0; j < 5; j++) if (this.data[i][j] === num) return [i, j];
        }
    }

    apply(num: number): void {
        if (this.unpicked.includes(num)) this.unpicked = this.unpicked.filter(x => x !== num);
        this.called.push(num);

        const arrRows = [
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0)
        ];

        const arrCols = [
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0),
            new Array(5).fill(0)
        ];

        for (const calledNum of this.called) {
            const pos = this.lookup(calledNum);
            if (pos === undefined) continue;

            const [y, x] = pos;

            arrRows[y][x] = 1;
            arrCols[x][y] = 1;
        }

        for (const row of arrRows) {
            if (row.filter(x => x === 1).length === 5) {
                this.bingo = true;
                break;
            }
        }

        for (const col of arrCols) {
            if (col.filter(x => x === 1).length === 5) {
                this.bingo = true;
                break;
            }
        }
    }
}

export default new Solution({
    year: 2021,
    day: 4,
    part: 2,
    parse(input) {
        const lines = input.split("\n").map(x => x.trim());
        const calledNums = lines
            .shift()!
            .trim()
            .split(",")
            .map(x => Number(x));

        return {
            lines,
            calledNums
        };
    },
    run({ lines, calledNums }) {
        const bingo = new Bingo();

        lines.shift();
        lines.push("");

        let tempBoard = [];
        for (const line of lines) {
            if (line === ``) {
                bingo.boards.push(new Board(tempBoard));
                tempBoard = [];
            } else tempBoard.push(line.split(/\s+/).map(x => parseInt(x)));
        }

        for (const num of calledNums) {
            const call = bingo.callNum(num);
            if (call !== null) return call;
        }

        // this should never run
        return "DNE";
    }
});
