export type UserID = string | number;
export type Role = "admin" | "editor" | "viewer"; //union
export type Theme = "light" | "dark" | "system"; //union

//interface
export interface Profile {
  username: string;
  avatarUrl: string;
  bio?: string; // Optional
}

export interface User {
  id: UserID;
  email: string;
  role: Role;
  profile: Profile;
}

export const roles: Role[] = ["admin", "editor"]; //array
export const response: [number, string] = [200, "Success"]; //tuple

export function createUser(email: string, role: Role = "viewer"): User {
  return {
    id: Math.random().toString(36).substring(2, 9),
    email,
    role,
    profile: {
      username: email.split("@")[0] ?? "anonymous",
      avatarUrl: "default.png",
    },
  };
}

export const updateTheme = (current: Theme): Theme => {
  return current === "light" ? "dark" : "light";
};
