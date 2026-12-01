import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2024,
    day: 3,
    part: 2,
    parse(input) {
        const exts = [...input.matchAll(/mul\(\d+,\d+\)|do\(\)|don't\(\)/g)].map(x => x[0]);
        let enabled = true;

        const muls = [];
        for (const ext of exts) {
            if (ext === `do()`) enabled = true;
            else if (ext === `don't()`) enabled = false;
            else if (enabled) muls.push(ext);
        }

        return muls;
    },
    run(data) {
        return [...data]
            .map(x =>
                x
                    .slice(4)
                    .split(`,`)
                    .map(x => parseInt(x))
            )
            .map(x => x[0] * x[1])
            .reduce((a, b) => a + b);
    }
});
