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
    part: 2,
    parse(input) {
        return input.split("") as Array<keyof typeof weights>;
    },
    run(data) {
        const counts = new Map<keyof typeof weights, number>();

        for (let i = 0; i < data.length; i++) {
            counts.set(data[i], (counts.get(data[i]) ?? 0) + 1);
        }

        let insts = [] as Array<keyof typeof weights>;
        while (true) {
            let pick = "" as keyof typeof weights;

            if (counts.get("r")! > 0) pick = "r";
            else if (counts.get("v")! > 0) pick = "v";
            else if (counts.get("b")! > 0) pick = "b";
            else if (counts.get("g")! > 0) pick = "g";
            else if (counts.get("y")! > 0) pick = "y";
            else if (counts.get("o")! > 0) pick = "o";
            else break;

            counts.set(pick, counts.get(pick)! - 1);
            insts.push(pick);
        }

        let ans = 0;
        let first = weights[insts[0]] - 1;
        ans += first > 0 ? first : first + 6;

        for (let i = 0; i < insts.length - 1; i++) {
            const old = insts[i];
            const news = insts[i + 1];

            const raw = weights[news] - weights[old];

            ans += raw > 0 ? raw : raw + 6;
        }

        return ans;
    }
});
