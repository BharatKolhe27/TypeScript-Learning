import { createUser } from "./Basic.js";
//generic
export function filterItems(items, callback) {
    return items.filter(callback);
}
export function getDetails(item) {
    return `Item ID is: ${item.id}`;
}
export class Store {
    items = [];
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
const userStore = new Store();
userStore.add(createUser("dev@test.com", "editor"));
userStore.add(createUser("boss@test.com", "admin"));
console.log("Total Users in Store:", userStore.getAll().length);
console.log("User List:", JSON.stringify(userStore.getAll(), null, 2));
//# sourceMappingURL=Generics.js.map