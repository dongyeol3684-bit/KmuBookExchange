import { useState } from "react";
import Header from "@/components/Header";
import BookCard, { type Book } from "@/components/BookCard";
import AuthModal from "@/components/AuthModal";
import PurchaseContactModal from "@/components/PurchaseContactModal";
import BookListingForm from "@/components/BookListingForm";
import Footer from "@/components/Footer";
import { useLocation } from "wouter";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showListingForm, setShowListingForm] = useState(false);
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const mockBooks: Book[] = [
    {
      id: "1",
      title: "자료구조와 알고리즘",
      courseName: "자료구조",
      department: "소프트웨어학부",
      price: 15000,
      condition: "상",
      sellerName: "김국민",
      sellerStudentId: "20210001",
      isSold: false,
    },
    {
      id: "2",
      title: "운영체제론",
      courseName: "운영체제",
      department: "소프트웨어학부",
      price: 18000,
      condition: "중",
      sellerName: "이학생",
      sellerStudentId: "20200123",
      isSold: false,
    },
    {
      id: "3",
      title: "미적분학",
      courseName: "미적분학1",
      department: "수학과",
      price: 12000,
      condition: "상",
      sellerName: "박수학",
      sellerStudentId: "20210456",
      isSold: true,
    },
    {
      id: "4",
      title: "일반물리학",
      courseName: "물리학1",
      department: "물리학과",
      price: 20000,
      condition: "중",
      sellerName: "최과학",
      sellerStudentId: "20190789",
      isSold: false,
    },
  ];

  const handleSellClick = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
    } else {
      setShowListingForm(true);
    }
  };

  const handleMyListingsClick = () => {
    setLocation("/my-listings");
  };

  const handlePurchaseClick = (book: Book) => {
    setSelectedBook(book);
    setPurchaseModalOpen(true);
  };

  const handleLogin = (email: string, password: string) => {
    console.log("로그인:", email, password);
    setIsAuthenticated(true);
    setUserEmail(email);
    setAuthModalOpen(false);
  };

  const handleSignup = (
    email: string,
    password: string,
    name: string,
    studentId: string,
    department: string,
    phone: string
  ) => {
    console.log("회원가입:", { email, password, name, studentId, department, phone });
    setIsAuthenticated(true);
    setUserEmail(email);
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail("");
  };

  const handleListingSubmit = (data: any) => {
    console.log("책 등록:", data);
    setShowListingForm(false);
  };

  const handleAdSubmit = (data: any) => {
    console.log("광고 신청:", data);
    alert("광고 신청이 접수되었습니다!");
  };

  if (showListingForm) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header
          onSellClick={handleSellClick}
          onMyListingsClick={handleMyListingsClick}
          onLoginClick={() => setAuthModalOpen(true)}
          onLogoClick={() => setShowListingForm(false)}
          isAuthenticated={isAuthenticated}
          userEmail={userEmail}
          onLogout={handleLogout}
        />
        <main className="flex-1 py-8 px-4">
          <BookListingForm
            onSubmit={handleListingSubmit}
            onCancel={() => setShowListingForm(false)}
            userEmail={userEmail}
            userName="김국민"
            userStudentId="20210001"
            userPhone="010-1234-5678"
          />
        </main>
        <Footer onAdSubmit={handleAdSubmit} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onSellClick={handleSellClick}
        onMyListingsClick={handleMyListingsClick}
        onLoginClick={() => setAuthModalOpen(true)}
        onLogoClick={() => setLocation("/")}
        isAuthenticated={isAuthenticated}
        userEmail={userEmail}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <div className="bg-primary/5 border-b">
          <div className="max-w-7xl mx-auto px-4 py-12 text-center">
            <h1 className="text-4xl font-bold mb-4">국민대 전공서적 중고거래</h1>
            <p className="text-lg text-muted-foreground">
              국민대학교 학생들을 위한 안전하고 편리한 책 거래 플랫폼
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">판매 중인 전공서적</h2>
            <p className="text-muted-foreground">
              {mockBooks.filter((b) => !b.isSold).length}권의 책이 판매 중입니다
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onPurchaseClick={handlePurchaseClick}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer onAdSubmit={handleAdSubmit} />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />

      <PurchaseContactModal
        open={purchaseModalOpen}
        onClose={() => setPurchaseModalOpen(false)}
        book={selectedBook}
        sellerEmail="seller@kookmin.ac.kr"
        sellerPhone="010-1234-5678"
      />
    </div>
  );
}
