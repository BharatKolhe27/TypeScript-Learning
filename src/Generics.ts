import type { User } from "./Basic.js";
import { createUser } from "./Basic.js";

// standard api interface
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  hasNext: boolean;
}

//generic
export function filterItems<T>(
  items: T[],
  callback: (item: T) => boolean,
): T[] {
  return items.filter(callback);
}
export function getDetails<T extends { id: string | number }>(item: T) {
  return `Item ID is: ${item.id}`;
}

export class Store<T> {
  private items: T[] = [];
  add(item: T): void {
    this.items.push(item);
  }
  getAll(): T[] {
    return this.items;
  }
}

const userStore = new Store<User>();
userStore.add(createUser("dev@test.com", "editor"));
userStore.add(createUser("boss@test.com", "admin"));

console.log("Total Users in Store:", userStore.getAll().length);
console.log("User List:", JSON.stringify(userStore.getAll(), null, 2));
