import { Solution } from "#utils/Solution.ts";

const weights = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6
};

export default new Solution({
    year: 2026,
    day: 2,
    part: 1,
    parse(input) {
        return input.split("") as Array<keyof typeof weights>;
    },
    run(data) {
        const len = data.length;

        let ans = 0;
        let first = weights[data[0]] - 1;
        ans += first > 0 ? first : first + 6;

        for (let i = 0; i < len - 1; i++) {
            const old = data[i];
            const news = data[i + 1];

            const raw = weights[news] - weights[old];

            ans += raw > 0 ? raw : raw + 6;
        }

        return ans;
    }
});
