export const add = (a: number, b: number) => a + b;
export function fib(n: number): number { let [x, y] = [0, 1]; for (let i = 0; i < n; i++) [x, y] = [y, x + y]; return x; }
