export const math = {
    /**
     * {@link Math.min()} for two arguments.
     * @param a The first number,
     * @param b The second number,
     * @returns The minimum of the two numbers.
     */
    min(a: number, b: number): number {
        return a < b ? a : b;
    },

    /**
     * {@link Math.max()} for two arguments.
     * @param a The first number,
     * @param b The second number,
     * @returns The maximum of the two numbers.
     */
    max(a: number, b: number): number {
        return a > b ? a : b;
    }
};
