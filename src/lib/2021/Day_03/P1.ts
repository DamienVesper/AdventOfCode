import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 3,
    part: 1,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        let gamma = ``;
        let epsilon = ``;

        const nums: number[][] = [];
        for (let i = 0; i < data[0].length; i++) nums.push([]);

        for (const number of data) {
            for (let i = 0; i < number.length; i++) {
                const num = parseInt(number[i]);
                if (!isNaN(num)) nums[i].push(num);
            }
        }

        for (let i = 0; i < nums.length; i++) {
            let count0 = 0;
            let count1 = 0;

            for (let j = 0; j < nums[i].length; j++) {
                if (nums[i][j] === 0) count0++;
                else if (nums[i][j] === 1) count1++;
            }

            if (count0 > count1) {
                gamma += `0`;
                epsilon += `1`;
            } else if (count1 > count0) {
                gamma += `1`;
                epsilon += `0`;
            }
        }

        return parseInt(gamma, 2) * parseInt(epsilon, 2);
    }
});
