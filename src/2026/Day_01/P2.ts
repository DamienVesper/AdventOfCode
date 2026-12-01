import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = fs.readFileSync(path.resolve(__dirname, `./input.txt`), `utf-8`);

const main = async () => {
    const map = data.split(`\n`).map(x => parseInt(x));
    const weight = new Map<number, number>();

    for (let i = 0; i < map.length; ++i) {
        const curWeight = weight.get(map[i]);
        weight.set(map[i], (curWeight ?? 0) + 1);
    }

    const res = [...weight.entries()].sort((a, b) => b[1] < a[1]).map(x => x[0]);

    let ans = res[0];
    for (let i = 1; i < 3; i++) {
        ans *= res[i];
    }

    console.log(ans);
};

if (process.argv.length <= 3) void main();
export default main;
