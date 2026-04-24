// 1. Type Assertion ('as')
// Use when you know more about the type than TS (common with DOM)
const myCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;

// Now TS allows canvas-specific methods
const ctx = myCanvas.getContext("2d");

// 2. Type Extraction ('infer')
// Automatically pulls a specific type out of an array or complex structure
type ExtractType<T> = T extends (infer U)[] ? U : T;

// Example: Data from an API array
type ComplexAPIResponse = { id: number; title: string; meta: object }[];

// No need to rewrite the whole object; 'infer' extracts it for you
type SingleItem = ExtractType<ComplexAPIResponse>;

const item: SingleItem = {
  id: 1,
  title: "TypeScript is OP",
  meta: {},
};
