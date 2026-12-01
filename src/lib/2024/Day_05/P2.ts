import { Solution } from "#utils/Solution.ts";

function rulesFailed(data: number[], rules: number[][], track?: number): number[][] {
    const fails: number[][] = [];
    for (const rule of rules) {
        const x1 = data.indexOf(rule[0]);
        const x2 = data.indexOf(rule[1]);

        if (track !== undefined && !rule.includes(track)) continue;
        if (x1 !== -1 && x2 !== -1 && x1 > x2 && !fails.includes(rule)) fails.push(rule);
    }

    return fails;
}

export default new Solution({
    year: 2024,
    day: 5,
    part: 2,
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
                let fails = rulesFailed(x, rules);
                if (fails.length === 0) return 0;

                while (fails.length !== 0) {
                    for (const fail of fails) {
                        for (let i = 0; i < x.length; i++) {
                            const track = x.splice(x.indexOf(fail[1]), 1)[0]; // only need to move one
                            x.splice(i, 0, fail[1]);

                            if (rulesFailed(x, rules, track).length === 0) break;
                        }
                    }

                    fails = rulesFailed(x, rules);
                }

                return x[Math.floor(x.length / 2)];
            })
            .reduce((a, b) => a + b);
    }
});
