import { Solution } from "#utils/Solution.ts";

const PTS: Record<string, number> = {
    ")": 3,
    "]": 57,
    "}": 1197,
    ">": 25137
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
    part: 1,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        let ans = 0;
        for (const line of data) {
            const opened: string[] = [];
            for (const token of line) {
                if (token in PAIRS) opened.push(token);
                else if (PAIRS[opened.pop()!] !== token) {
                    ans += PTS[token];
                    break;
                }
            }
        }

        return ans;
    }
});
