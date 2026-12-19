import { math } from "#utils/math.ts";
import { Solution } from "#utils/Solution.ts";

type Line = Record<"x1" | "x2" | "y1" | "y2", number>;

function* getAllPoints({ x1, x2, y1, y2 }: Line): Generator<number> {
    const dx = Math.sign(x2 - x1);
    const dy = Math.sign(y2 - y1);

    const steps = math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));

    for (let i = 0; i <= steps; i++) {
        yield (x1 + i * dx) * 1e3 + (y1 + i * dy);
    }
}

export default new Solution({
    year: 2021,
    day: 5,
    part: 1,
    parse(input) {
        const lines = input.split("\n");
        const formattedLines: Line[] = [];

        for (const line of lines) {
            const [p1, p2] = line.split(" -> ");
            const [x1, y1] = p1.split(",").map(Number);
            const [x2, y2] = p2.split(",").map(Number);

            if (x1 === x2 || y1 === y2) formattedLines.push({ x1, x2, y1, y2 });
        }

        return formattedLines;
    },
    run(data) {
        const alreadyCounted = new Set<number>();
        const alreadyPointed = new Set<number>();

        let ans = 0;
        for (const line of data) {
            for (const point of getAllPoints(line)) {
                if (alreadyCounted.has(point) && !alreadyPointed.has(point)) {
                    alreadyPointed.add(point);
                    ans++;
                }

                alreadyCounted.add(point);
            }
        }

        return ans;
    }
});
