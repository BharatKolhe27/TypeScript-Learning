import type { User, Profile } from "../src/Basic.js";

// partial - optional everthing
type UpdateProfileInput = Partial<Profile>;

// Required - mandatory
type FinalProfile = Required<Profile>;

// Readonly -no change possible
const config: Readonly<{ api: string; port: number }> = {
  api: "https://api.com",
  port: 3000,
};

//  Pick: can choose any
type UserAuthInfo = Pick<User, "email" | "role">;

// omit - everthing except the omitted one
type UserWithoutID = Omit<User, "id">;

// Record for key and value pair
const RoleDescriptions: Record<string, string> = {
  admin: "Can do everything",
  editor: "Can edit posts",
  viewer: "Can only read",
};

export function checkRole(role: "admin" | "viewer"): string {
  switch (role) {
    case "admin":
      return "Welcome Boss";
    case "viewer":
      return "Enjoy reading";
    default:
      const _exhaustive: never = role;
      return _exhaustive;
  }
}

console.log("--- Output ---");
console.log("Admin Check:", checkRole("admin"));
console.log("Viewer Check:", checkRole("viewer"));
