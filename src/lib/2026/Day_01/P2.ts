import { Solution } from "#utils/Solution.ts";

export default new Solution({
    year: 2026,
    day: 1,
    part: 1,
    parse(input) {
        return input.split("\n").map(x => Number(x));
    },
    run(data) {
        const counts = new Map<number, number>();
        for (const id of data) counts.set(id, (counts.get(id) ?? 0) + 1);

        return [...counts.keys()]
            .sort((a, b) => counts.get(a)! - counts.get(b)!)
            .slice(0, 3)
            .reduce((a, b) => a * b, 1);
    }
});
