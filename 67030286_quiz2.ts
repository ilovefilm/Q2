class Book {
    private isbn: string;
    private title: string;
    private author: string;
    private price: number;

    constructor(isbn: string, title: string, author: string, price: number) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.price = price;
    }

    getIsbn(): string { return this.isbn; }
    getTitle(): string { return this.title; }
    getPrice(): number { return this.price; }
}

class Cart {
    private cartId: string;
    private items: Book[] = []; 

    constructor(cartId: string) {
        this.cartId = cartId;
    }

    addBook(book: Book): void {
        this.items.push(book);
    }

    
    getTotalPrice(): number {
        let total = 0;
        for (const book of this.items) {
            total += book.getPrice();
        }
        return total;
    }

    getInfo(): void {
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