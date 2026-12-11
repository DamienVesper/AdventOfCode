import { argv } from "bun";

import { parseArgs } from "util";

import { Client } from "#utils/Client.ts";

const args = parseArgs({
    args: argv,
    options: {
        mode: {
            type: "string"
        },
        year: {
            type: "string"
        },
        day: {
            type: "string"
        }
    },
    strict: true,
    allowPositionals: true
});

enum Mode {
    Solve = "solve",
    Test = "test",
    Submit = "submit"
}

const client = new Client();

switch (args.values.mode as Mode) {
    case Mode.Solve: {
        console.log(
            await client.solve({
                year: Number(args.values.year!),
                day: Number(args.values.day!),
                test: false
            })
        );
        break;
    }

    case Mode.Test: {
        // TODO: Properly implement this.
        console.log(
            await client.solve({
                year: Number(args.values.year!),
                day: Number(args.values.day!),
                test: true
            })
        );
        break;
    }

    case Mode.Submit: {
        // TODO: Implement this.
        break;
    }
}
