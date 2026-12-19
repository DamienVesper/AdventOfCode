import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2021,
    day: 6,
    part: 2,
    parse(input) {
        const counts = new Array(9).fill(0);

        for (const line of input.split(",")) counts[Number(line)]++;
        return counts;
    },
    run(data) {
        for (let i = 0; i < 256; i++) {
            const t0 = data[0];
            const t1 = data[1];
            const t2 = data[2];
            const t3 = data[3];
            const t4 = data[4];
            const t5 = data[5];
            const t6 = data[6];
            const t7 = data[7];
            const t8 = data[8];

            data[0] = t1;
            data[1] = t2;
            data[2] = t3;
            data[3] = t4;
            data[4] = t5;
            data[5] = t6;
            data[6] = t7 + t0;
            data[7] = t8;
            data[8] = t0;
        }

        return data.reduce((a, b) => a + b);
    }
});
