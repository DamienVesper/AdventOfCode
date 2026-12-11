import { file } from "bun";

import { Solution, type SolutionOpts } from "./Solution.ts";

export class Client {
    /**
     * @todo clean this up lol
     */
    async solve(opts: Pick<SolutionOpts<any>, "year" | "day"> & { test: boolean }): Promise<string> {
        const dir = `../lib/${opts.year}/Day_${String(opts.day).padStart(2, "0")}`;
        const solPaths = {
            input: import.meta.resolve(`${dir}/input.txt`),
            p1: import.meta.resolve(`${dir}/P1.ts`),
            p2: import.meta.resolve(`${dir}/P2.ts`)
        };

        const sol1 = (await import(solPaths.p1).catch(() => {})) as typeof import("#lib/2026/Day_01/P1.ts") | undefined;
        const sol2 = (await import(solPaths.p2).catch(() => {})) as typeof import("#lib/2026/Day_01/P1.ts") | undefined;

        const input = await file(new URL(solPaths.input)).text();

        let now = performance.now();

        const res1 = sol1 ? Solution.solve(sol1.default, input) : "DNE";
        const t1 = performance.now() - now;

        if (opts.test) now = performance.now();
        const res2 = sol2 ? Solution.solve(sol2.default, input) : "DNE";

        return (
            opts.test
                ? [
                      `Part 1: ${res1}`,
                      `Completed in ${t1.toFixed(4)}ms.`,
                      `Part 2: ${res2}`,
                      `Completed in ${(performance.now() - now).toFixed(4)}ms.`
                  ]
                : [`Part 1: ${res1}`, `Part 2: ${res2}`]
        ).join("\n");
    }
}
