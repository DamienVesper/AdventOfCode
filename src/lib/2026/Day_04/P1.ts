import { Solution } from "#utils/Solution.ts";

function isCommon(barcode: string, s: number): boolean {
    for (let i = 0; i < s; i++) {
        const seen = new Set<string>();
        for (let j = i; j < barcode.length; j += s) {
            const char = barcode[j];
            if (char !== "?") seen.add(char);
        }

        if (seen.size > 1) return false;
    }

    return true;
}

export default new Solution({
    year: 2026,
    day: 4,
    part: 1,
    parse(input) {
        return input.split("\n");
    },
    run(data) {
        return data
            .map(barcode => {
                for (let i = 1; i <= barcode.length; i++) {
                    if (isCommon(barcode, i)) return i;
                }

                return barcode.length;
            })
            .reduce((a, b) => a + b);
    }
});
