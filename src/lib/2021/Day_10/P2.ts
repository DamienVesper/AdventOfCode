import { Solution } from "#utils/Solution.ts";

const PTS: Record<string, number> = {
    ")": 1,
    "]": 2,
    "}": 3,
    ">": 4
};

const PAIRS: Record<string, string> = {
    "(": ")",
    "[": "]",
    "{": "}",
    "<": ">"
};

export default new Solution({
    year: 2021,
    day: 10,
    part: 2,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        const totals: number[] = [];
        lines: for (const line of data) {
            const opened: string[] = [];
            let res = 0;

            for (const token of line) {
                if (token in PAIRS) opened.push(token);
                else if (PAIRS[opened.pop()!] !== token) {
                    continue lines;
                }
            }

            for (const token of opened.reverse()) {
                res *= 5;
                res += PTS[PAIRS[token]];
            }

            totals.push(res);
        }

        return totals.sort((a, b) => a - b)[Math.floor(totals.length / 2)];
    }
});
