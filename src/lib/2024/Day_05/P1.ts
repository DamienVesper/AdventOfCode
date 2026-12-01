import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2024,
    day: 5,
    part: 1,
    parse(input) {
        const data = input.split("\n\n");
        return {
            rules: data[0].split("\n").map(x => x.split("|").map(x => Number(x))),
            data: data[1].split("\n").map(x => x.split(",").map(x => Number(x)))
        };
    },
    run({ rules, data }) {
        return data
            .map(x => {
                for (const rule of rules) {
                    const x1 = x.indexOf(rule[0]);
                    const x2 = x.indexOf(rule[1]);

                    if (x1 !== -1 && x2 !== -1 && x1 > x2) return 0;
                }

                return x[Math.floor(x.length / 2)];
            })
            .reduce((a, b) => a + b);
    }
});
