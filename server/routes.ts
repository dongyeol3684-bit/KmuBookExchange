import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertBookSchema, insertAdSchema } from "@shared/schema";
import "./types";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existing = await storage.getUserByEmail(data.email);
      if (existing) {
        return res.status(400).json({ error: "이미 등록된 이메일입니다" });
      }

      const user = await storage.createUser(data);
      req.session.userId = user.id;
      req.session.userEmail = user.email;
      
      res.json({ 
        id: user.id,
        email: user.email,
        name: user.name,
        studentId: user.studentId,
        department: user.department,
        phone: user.phone
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(400).json({ error: "회원가입 실패" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "이메일 또는 비밀번호가 올바르지 않습니다" });
      }

      req.session.userId = user.id;
      req.session.userEmail = user.email;
      
      res.json({ 
        id: user.id,
        email: user.email,
        name: user.name,
        studentId: user.studentId,
        department: user.department,
        phone: user.phone
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({ error: "로그인 실패" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err: Error | null) => {
      if (err) {
        return res.status(500).json({ error: "로그아웃 실패" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "인증되지 않음" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
    }

    res.json({ 
      id: user.id,
      email: user.email,
      name: user.name,
      studentId: user.studentId,
      department: user.department,
      phone: user.phone
    });
  });

  // Book routes
  app.get("/api/books", async (req, res) => {
    try {
      const allBooks = await storage.getAllBooks();
      
      // Join with user data to get seller info
      const booksWithSellerInfo = await Promise.all(
        allBooks.map(async (book) => {
          const seller = await storage.getUserByEmail(book.sellerEmail);
          return {
            ...book,
            sellerName: seller?.name || "알 수 없음",
            sellerStudentId: seller?.studentId || "",
            sellerPhone: seller?.phone || "",
          };
        })
      );
      
      res.json(booksWithSellerInfo);
    } catch (error) {
      console.error("Get books error:", error);
      res.status(500).json({ error: "책 목록 조회 실패" });
    }
  });

  app.post("/api/books", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "로그인이 필요합니다" });
    }

    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
      }

      const data = insertBookSchema.parse({
        ...req.body,
        sellerEmail: user.email,
      });

      const book = await storage.createBook(data);
      
      res.json({
        ...book,
        sellerName: user.name,
        sellerStudentId: user.studentId,
        sellerPhone: user.phone,
      });
    } catch (error) {
      console.error("Create book error:", error);
      res.status(400).json({ error: "책 등록 실패" });
    }
  });

  app.get("/api/books/my", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "로그인이 필요합니다" });
    }

    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
      }

      const myBooks = await storage.getBooksBySellerEmail(user.email);
      
      const booksWithSellerInfo = myBooks.map(book => ({
        ...book,
        sellerName: user.name,
        sellerStudentId: user.studentId,
        sellerPhone: user.phone,
      }));
      
      res.json(booksWithSellerInfo);
    } catch (error) {
      console.error("Get my books error:", error);
      res.status(500).json({ error: "내 책 목록 조회 실패" });
    }
  });

  app.patch("/api/books/:id", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "로그인이 필요합니다" });
    }

    try {
      const { id } = req.params;
      const updates = req.body;
      
      const updatedBook = await storage.updateBook(id, updates);
      
      if (!updatedBook) {
        return res.status(404).json({ error: "책을 찾을 수 없습니다" });
      }

      const seller = await storage.getUserByEmail(updatedBook.sellerEmail);
      
      res.json({
        ...updatedBook,
        sellerName: seller?.name || "알 수 없음",
        sellerStudentId: seller?.studentId || "",
        sellerPhone: seller?.phone || "",
      });
    } catch (error) {
      console.error("Update book error:", error);
      res.status(400).json({ error: "책 수정 실패" });
    }
  });

  // Ad routes
  app.get("/api/ads", async (req, res) => {
    try {
      const allAds = await storage.getAllAds();
      res.json(allAds);
    } catch (error) {
      console.error("Get ads error:", error);
      res.status(500).json({ error: "광고 목록 조회 실패" });
    }
  });

  app.post("/api/ads", async (req, res) => {
    try {
      const data = insertAdSchema.parse(req.body);
      const ad = await storage.createAd(data);
      res.json(ad);
    } catch (error) {
      console.error("Create ad error:", error);
      res.status(400).json({ error: "광고 신청 실패" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
