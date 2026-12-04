import { expect, test } from "bun:test";
import { add, fib } from "./math";

test("add", () => expect(add(2, 3)).toBe(5));
test("fib", () => expect(fib(30)).toBe(832040));
