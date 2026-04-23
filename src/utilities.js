// Readonly -no change possible
const config = {
    api: "https://api.com",
    port: 3000,
};
// Record for key and value pair
const RoleDescriptions = {
    admin: "Can do everything",
    editor: "Can edit posts",
    viewer: "Can only read",
};
export function checkRole(role) {
    switch (role) {
        case "admin":
            return "Welcome Boss";
        case "viewer":
            return "Enjoy reading";
        default:
            const _exhaustive = role;
            return _exhaustive;
    }
}
console.log("--- Output ---");
console.log("Admin Check:", checkRole("admin"));
console.log("Viewer Check:", checkRole("viewer"));
//# sourceMappingURL=utilities.js.map