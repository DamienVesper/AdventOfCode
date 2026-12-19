import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 8,
    part: 1,
    parse(input) {
        return input.split("\n").flatMap(x => x.split(" | ")[1].split(" "));
    },
    run(data) {
        let ans = 0;
        for (const item of data) {
            if (item.length === 2 || item.length === 3 || item.length === 4 || item.length === 7) ans++;
        }

        return ans;
    }
});
