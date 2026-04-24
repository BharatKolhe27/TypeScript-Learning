// 1. Inference
let username = "hitesh_codes"; // TS auto-detects this as a string
// username = 404; // Error: Cannot change string to number

// 2. Literal Types
type ThemeMode = "light" | "dark" | "system";
let currentTheme: ThemeMode = "dark";
// currentTheme = "blue"; // Error: Value must match the 3 options

// 3. Let vs Const
let city = "Indore"; // Type: string (Value can change)
const country = "India"; // Type: "India" (Value is fixed/literal)
