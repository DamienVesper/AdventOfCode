import { math } from "#utils/math.ts";
import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 7,
    part: 2,
    parse(input) {
        return input.split(",").map(Number);
    },
    run(data) {
        let ans = 0;
        const max = Math.max(...data);

        for (let i = Math.min(...data); i <= max; i++) {
            let res = 0;

            for (const crab of data) {
                const d = Math.abs(crab - i);
                res += (d * (d + 1)) / 2;
            }

            ans = ans === 0 ? res : math.min(res, ans);
        }

        return ans;
    }
});
