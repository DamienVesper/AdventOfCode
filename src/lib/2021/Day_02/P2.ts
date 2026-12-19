import { Solution } from "#utils/Solution.ts";

type StepType = "forward" | "up" | "down";

export default new Solution({
    year: 2021,
    day: 2,
    part: 2,
    parse(input) {
        return input
            .split("\n")
            .map(x => x.split(` `))
            .map(x => ({
                type: x[0] as StepType,
                amt: Number(x[1])
            }));
    },
    run(data) {
        data.pop();

        const pos = {
            x: 0,
            y: 0,
            z: 0
        };

        for (const { amt, type } of data) {
            switch (type) {
                case "forward":
                    pos.x += amt;
                    pos.y += pos.z * amt;
                    break;
                case "up":
                    pos.z -= amt;
                    break;
                case "down":
                    pos.z += amt;
                    break;
            }
        }

        return pos.x * pos.y;
    }
});
