"use strict";
class Book {
    isbn;
    title;
    author;
    price;
    constructor(isbn, title, author, price) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.price = price;
    }
    getIsbn() { return this.isbn; }
    getTitle() { return this.title; }
    getPrice() { return this.price; }
}
// Class Cart สำหรับจัดการตะกร้าสินค้า
class Cart {
    cartId;
    items = [];
    constructor(cartId) {
        this.cartId = cartId;
    }
    addBook(book) {
        this.items.push(book);
    }
    getTotalPrice() {
        let total = 0;
        for (const book of this.items) {
            total += book.getPrice();
        }
        return total;
    }
    getInfo() {
        console.log("=== ใบเสร็จรับเงิน ===");
        console.log(`รหัสตะกร้า: ${this.cartId}`);
        console.log("รายการ:");
        for (const book of this.items) {
            console.log(`- ${book.getTitle()} (${book.getIsbn()}): ${book.getPrice()} บาท`);
        }
        console.log(`ราคารวม: ${this.getTotalPrice()} บาท`);
    }
}
const book1 = new Book("978-0132350884", "Clean Code", "Robert C. Martin", 450);
const book2 = new Book("978-1234567890", "TypeScript Deep Dive", "Basarat Ali Syed", 320);
const myCart = new Cart("CO01");
myCart.addBook(book1);
myCart.addBook(book2);
myCart.getInfo();
