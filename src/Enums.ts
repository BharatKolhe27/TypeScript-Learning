// 1. Standard Enum
enum UserRole {
  Admin = 1,
  Editor, // Auto-assigned 2
  Viewer, // Auto-assigned 3
}
// Reverse Mapping: UserRole[1] returns the string "Admin"

// 2. Const Enum
const enum API_STATUS {
  SUCCESS = 200,
  NOT_FOUND = 404,
}
// Inlining: This enum disappears after compilation to make JS faster
