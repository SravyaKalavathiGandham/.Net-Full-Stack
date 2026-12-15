// ========================================
// GENERIC CLASS - STORAGE<T>
// ========================================

export class Storage<T> {

    // Array to store items of generic type T
    private items: T[] = [];

    // Add Item
    addItem(item: T): void {

        this.items.push(item);

        console.log("Item added to storage successfully!");

    }

    // Get Item using Index
    getItem(index: number): T {

        if (index < 0 || index >= this.items.length) {

            throw new Error("Invalid storage index!");

        }

        return this.items[index];

    }

    // Get All Items
    getAllItems(): T[] {

        return this.items;

    }

}