import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 1,
    part: 1,
    parse(input) {
        return input.split("\n").map(x => Number(x));
    },
    run(data) {
        let ans = 0;
        let prevElevation: number | null = null;

        for (const elevation of data) {
            if (prevElevation !== null && elevation > prevElevation) ans++;
            prevElevation = elevation;
        }

        return ans;
    }
});
