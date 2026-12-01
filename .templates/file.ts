import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2026,
    day: 1,
    part: 1,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        return data.reduce((a, b) => a + b);
    }
});
