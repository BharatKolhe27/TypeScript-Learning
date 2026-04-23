export const roles = ["admin", "editor"]; //array
export const response = [200, "Success"]; //tuple
export function createUser(email, role = "viewer") {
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
export const updateTheme = (current) => {
    return current === "light" ? "dark" : "light";
};
//# sourceMappingURL=Basic.js.map