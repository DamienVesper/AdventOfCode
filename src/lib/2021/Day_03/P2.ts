import { Solution } from "#utils/Solution.ts";

function getO2Rating(nums: string[], index: number): number {
    const mostCommonBit =
        nums.filter(x => x.charAt(index) === `1`).length >= nums.filter(x => x.charAt(index) === `0`).length
            ? `1`
            : `0`;
    const newNums = nums.filter(x => x.charAt(index) === mostCommonBit);

    if (newNums.length > 1) return getO2Rating(newNums, index + 1);
    else return parseInt(newNums[0], 2);
}

function getCO2Rating(nums: string[], index: number): number {
    const leastCommonBit =
        nums.filter(x => x.charAt(index) === `0`).length <= nums.filter(x => x.charAt(index) === `1`).length
            ? `0`
            : `1`;
    const newNums = nums.filter(x => x.charAt(index) === leastCommonBit);

    if (newNums.length > 1) return getCO2Rating(newNums, index + 1);
    else return parseInt(newNums[0], 2);
}

export default new Solution({
    year: 2021,
    day: 3,
    part: 2,
    parse(input) {
        // todo: check why i trimmed here and if it's necessary
        return input.split("\n").map(x => x.trim());
    },
    run(data) {
        return getO2Rating(data, 0) * getCO2Rating(data, 0);
    }
});
