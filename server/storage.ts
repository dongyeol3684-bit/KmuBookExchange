import { type User, type InsertUser, type Book, type InsertBook, type Ad, type InsertAd, users, books, ads } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Book methods
  getAllBooks(): Promise<Book[]>;
  getBooksBySellerEmail(sellerEmail: string): Promise<Book[]>;
  createBook(book: InsertBook): Promise<Book>;
  updateBook(id: string, updates: Partial<Book>): Promise<Book | undefined>;

  // Ad methods
  getAllAds(): Promise<Ad[]>;
  createAd(ad: InsertAd): Promise<Ad>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Book methods
  async getAllBooks(): Promise<Book[]> {
    return await db.select().from(books).orderBy(books.createdAt);
  }

  async getBooksBySellerEmail(sellerEmail: string): Promise<Book[]> {
    return await db.select().from(books).where(eq(books.sellerEmail, sellerEmail)).orderBy(books.createdAt);
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const result = await db.insert(books).values(insertBook).returning();
    return result[0];
  }

  async updateBook(id: string, updates: Partial<Book>): Promise<Book | undefined> {
    const result = await db.update(books).set(updates).where(eq(books.id, id)).returning();
    return result[0];
  }

  // Ad methods
  async getAllAds(): Promise<Ad[]> {
    return await db.select().from(ads).orderBy(ads.createdAt);
  }

  async createAd(insertAd: InsertAd): Promise<Ad> {
    const result = await db.insert(ads).values(insertAd).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
