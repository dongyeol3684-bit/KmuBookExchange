import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import BookCard, { type Book } from "@/components/BookCard";
import AuthModal from "@/components/AuthModal";
import PurchaseContactModal from "@/components/PurchaseContactModal";
import BookListingForm, { type BookListingFormData } from "@/components/BookListingForm";
import Footer from "@/components/Footer";
import { useLocation } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface UserData {
  id: string;
  email: string;
  name: string;
  studentId: string;
  department: string;
  phone: string;
}

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showListingForm, setShowListingForm] = useState(false);

  const { data: user, isLoading: userLoading } = useQuery<UserData>({
    queryKey: ["/api/auth/me"],
    retry: false,
  });

  const { data: books = [], isLoading: booksLoading } = useQuery<Book[]>({
    queryKey: ["/api/books"],
  });

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const res = await apiRequest("POST", "/api/auth/login", { email, password });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      setAuthModalOpen(false);
    },
    onError: () => {
      alert("로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.");
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: {
      email: string;
      password: string;
      name: string;
      studentId: string;
      department: string;
      phone: string;
    }) => {
      const res = await apiRequest("POST", "/api/auth/signup", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      setAuthModalOpen(false);
      alert("회원가입이 완료되었습니다!");
    },
    onError: () => {
      alert("회원가입에 실패했습니다. 이미 등록된 이메일일 수 있습니다.");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/auth/logout");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
    },
  });

  const createBookMutation = useMutation({
    mutationFn: async (data: BookListingFormData) => {
      const res = await apiRequest("POST", "/api/books", {
        title: data.title,
        courseName: data.courseName,
        department: data.department,
        price: parseInt(data.price),
        condition: data.condition,
        description: data.description,
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
      setShowListingForm(false);
      alert("책이 성공적으로 등록되었습니다!");
    },
    onError: () => {
      alert("책 등록에 실패했습니다.");
    },
  });

  const createAdMutation = useMutation({
    mutationFn: async (data: {
      companyName: string;
      ceoName: string;
      phone: string;
      email: string;
    }) => {
      const res = await apiRequest("POST", "/api/ads", data);
      return await res.json();
    },
    onSuccess: () => {
      alert("광고 신청이 접수되었습니다!");
    },
  });

  const handleSellClick = () => {
    if (!user) {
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
    loginMutation.mutate({ email, password });
  };

  const handleSignup = (
    email: string,
    password: string,
    name: string,
    studentId: string,
    department: string,
    phone: string
  ) => {
    signupMutation.mutate({ email, password, name, studentId, department, phone });
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const handleListingSubmit = (data: BookListingFormData) => {
    createBookMutation.mutate(data);
  };

  const handleAdSubmit = (data: {
    companyName: string;
    ceoName: string;
    phone: string;
    email: string;
  }) => {
    createAdMutation.mutate(data);
  };

  if (showListingForm) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header
          onSellClick={handleSellClick}
          onMyListingsClick={handleMyListingsClick}
          onLoginClick={() => setAuthModalOpen(true)}
          onLogoClick={() => setShowListingForm(false)}
          isAuthenticated={!!user}
          userEmail={user?.email}
          onLogout={handleLogout}
        />
        <main className="flex-1 py-8 px-4">
          <BookListingForm
            onSubmit={handleListingSubmit}
            onCancel={() => setShowListingForm(false)}
            userEmail={user?.email}
            userName={user?.name}
            userStudentId={user?.studentId}
            userPhone={user?.phone}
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
        isAuthenticated={!!user}
        userEmail={user?.email}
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
              {books.filter((b) => !b.isSold).length}권의 책이 판매 중입니다
            </p>
          </div>

          {booksLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>로딩 중...</p>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>아직 등록된 책이 없습니다.</p>
              <p className="mt-2">첫 번째 책을 등록해보세요!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onPurchaseClick={handlePurchaseClick}
                />
              ))}
            </div>
          )}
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
        sellerEmail={selectedBook?.sellerEmail}
        sellerPhone={selectedBook?.sellerPhone}
      />
    </div>
  );
}
