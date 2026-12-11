export interface SolutionOpts<T> {
    /**
     * The year the problem was released.
     */
    year: number;
    /**
     * The day the problem was released.
     */
    day: number;
    /**
     * The part of the problem.
     */
    part: number;
    /**
     * Parse the problem's input. Passed to `run`.
     */
    parse: (input: string) => T;
    /**
     * Run the solution based on the parsed input.
     * @param data The parsed input.
     * @returns The solution, as a string or number.
     */
    run: (data: T) => string | number;
}

export class Solution<T> {
    year: SolutionOpts<T>["year"];
    day: SolutionOpts<T>["day"];
    part: SolutionOpts<T>["part"];

    parse: SolutionOpts<T>["parse"];
    run: SolutionOpts<T>["run"];

    constructor(opts: SolutionOpts<T>) {
        this.year = opts.year;
        this.day = opts.day;
        this.part = opts.part;

        this.parse = opts.parse;
        this.run = opts.run;
    }

    /**
     * Calculate a result for the given input.
     * @param solution The solution instance.
     * @param input The input string.
     */
    static solve<T>(solution: Solution<T>, input: string): string {
        return String(solution.run(solution.parse(input.trim())));
    }

    /**
     * Test a solution with an expected result.
     * @param solution The solution to test.
     * @param input The test input.
     * @param result The expected result.
     */
    static test<T>(solution: Solution<T>, input: string, result: string): boolean {
        return this.solve(solution, input) === result;
    }
}
