import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 1,
    part: 2,
    parse(input) {
        return input.split("\n").map(x => Number(x));
    },
    run(data) {
        data.pop();

        let ans = 0;
        let prevElevationSum: number | null = null;

        for (let i = 0; i < data.length; i++) {
            if (data[i + 2] === null) break;
            const currentElevationSum = data[i] + data[i + 1] + data[i + 2];

            if (prevElevationSum === null) {
                prevElevationSum = currentElevationSum;
                continue;
            } else if (currentElevationSum > prevElevationSum) ans++;

            prevElevationSum = currentElevationSum;
        }

        return ans;
    }
});
