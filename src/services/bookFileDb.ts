import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "books.json");

// TODO 1: Implement readDb(): DbShape
// - ตรวจสอบและสร้างโฟลเดอร์ data/ และไฟล์ books.json หากยังไม่มี
// - อ่านไฟล์ text (utf-8) และใช้ JSON.parse
function readDb(): DbShape {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(dbPath)) {
    const initialData: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data) as DbShape;
}

// TODO 2: Implement writeDb(db: DbShape)
// - ใช้ JSON.stringify(db, null, 2) และ writeFileSync แบบ utf-8
function writeDb(db: DbShape) {
  const data = JSON.stringify(db, null, 2);
  fs.writeFileSync(dbPath, data, "utf-8");
}

// TODO 3: Implement readBooks(): Book[]
export function readBooks(): Book[] {
  try {
    return readDb().books;
  } catch (error) {
    return [];
  }
}

// TODO 4: Implement addBook(bookName: string): Book
// - อ่านไฟล์ล่าสุดก่อนเสมอ, ตรวจสอบชื่อห้ามว่าง, คำนวณ ID (max + 1)
export function addBook(bookName: string): Book | null {
  if (!bookName || bookName.trim() === "") return null;
  const db = readDb();
  const nextId = db.books.length > 0 ? Math.max(...db.books.map(b => b.bookNo)) + 1 : 1;
  const newBook: Book = { bookNo: nextId, bookName: bookName.trim() };
  db.books.push(newBook);
  writeDb(db);
  return newBook;
}

// Challenge: Delete & Search
export function deleteBook(bookNo: number) {
  const db = readDb();
  db.books = db.books.filter(b => b.bookNo !== bookNo);
  writeDb(db);
}

export function searchBooks(query: string) {
  return readBooks().filter(b => b.bookName.toLowerCase().includes(query.toLowerCase()));
}