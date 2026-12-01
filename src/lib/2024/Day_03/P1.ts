import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2024,
    day: 3,
    part: 1,
    parse(input) {
        return input.matchAll(/mul\(\d+,\d+\)/g);
    },
    run(data) {
        return [...data]
            .map(x =>
                x[0]
                    .slice(4)
                    .split(`,`)
                    .map(x => parseInt(x))
            )
            .map(x => x[0] * x[1])
            .reduce((a, b) => a + b);
    }
});
