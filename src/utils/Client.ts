import { file } from "bun";

import { Solution, type SolutionOpts } from "./Solution.ts";

export class Client {
    /**
     * @todo clean this up lol
     */
    async solve(opts: Pick<SolutionOpts<any>, "year" | "day">): Promise<string> {
        const dir = `../lib/${opts.year}/Day_${String(opts.day).padStart(2, "0")}`;
        const solPaths = {
            input: import.meta.resolve(`${dir}/input.txt`),
            p1: import.meta.resolve(`${dir}/P1.ts`),
            p2: import.meta.resolve(`${dir}/P2.ts`)
        };

        const sol1 = (await import(solPaths.p1).catch(() => {})) as typeof import("#lib/2026/Day_01/P1.ts") | undefined;
        const sol2 = (await import(solPaths.p2).catch(() => {})) as typeof import("#lib/2026/Day_01/P1.ts") | undefined;

        const input = await file(new URL(solPaths.input)).text();
        return [
            `Part 1: ${sol1 ? Solution.solve(sol1.default, input) : "DNE"}`,
            `Part 2: ${sol2 ? Solution.solve(sol2.default, input) : "DNE"}`
        ].join("\n");
    }
}
