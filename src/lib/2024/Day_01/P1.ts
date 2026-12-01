import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2024,
    day: 1,
    part: 1,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        const a: number[] = [];
        const b: number[] = [];

        for (const line of data) {
            const [x, y] = line.split("   ");
            a.push(Number(x));
            b.push(Number(y));
        }

        a.sort((a, b) => a - b);
        b.sort((a, b) => a - b);

        return a.map((f, i) => Math.abs(f - b[i])).reduce((a, b) => a + b);
    }
});
