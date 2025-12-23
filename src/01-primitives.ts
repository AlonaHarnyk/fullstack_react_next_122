/**
 * - Прості типи: any, number, string, boolean, null, undefined
 * - Виведення типів (type inference)
 */

let a = "test";
let b = 5;
let c = true;

let d: null = null;
let e: undefined = undefined;

let f: any;

// f = 5;
// f = "test";
// f = true;

// unknown

let g: unknown;

// g = 5;
// g = "test";
// g = true;

// g.toLowerCase();

if (typeof g === "string") {
  g.toLowerCase();
}
