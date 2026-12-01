import { Solution } from "#utils/Solution.ts";

function checkBad(nums: number[]) {
    let isIncreasing: boolean | undefined = undefined;
    let isDecreasing: boolean | undefined = undefined;
    let isSafe = true;

    nums.forEach((f, i) => {
        if (i !== 0) {
            const prev = nums[i - 1];

            if (prev < f) {
                isIncreasing === undefined ? (isIncreasing = true) : void 0;
                isSafe = isSafe && isIncreasing && !isDecreasing;
            } else if (prev > f) {
                isDecreasing === undefined ? (isDecreasing = true) : void 0;
                isSafe = isSafe && isDecreasing && !isIncreasing;
            } else isSafe = false;

            isSafe = isSafe && Math.abs(f - prev) <= 3 && Math.abs(f - prev) >= 1;
        }
    });

    return isSafe;
}

export default new Solution({
    year: 2024,
    day: 2,
    part: 2,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        let ans = 0;
        for (const line of data) {
            const nums = line.split(` `).map(x => parseInt(x));

            let isSafe: boolean | undefined = checkBad(nums);
            if (!isSafe) {
                nums.forEach((f, i) => {
                    const newNums = nums.slice(0, i).concat(nums.slice(i + 1, nums.length));
                    isSafe !== undefined ? (isSafe = checkBad(newNums)) : void 0;
                    if (isSafe) {
                        isSafe = undefined;
                        ans++;
                        return;
                    }
                });
            }

            isSafe && ans++;
        }

        return ans;
    }
});
