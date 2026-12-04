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
    part: 2,
    parse(input) {
        return input.split("\n").join("");
    },
    run(data) {
        for (let i = 1; i <= data.length; i++) {
            if (isCommon(data, i)) return i;
        }

        return data.length;
    }
});
