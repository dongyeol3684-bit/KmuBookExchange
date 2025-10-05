import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { BookOpen } from "lucide-react";
import { storage, type BookListing } from "@/lib/storage";

export default function MyListingsPage() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState(storage.getUser());
  const [myListings, setMyListings] = useState<BookListing[]>([]);

  useEffect(() => {
    const storedUser = storage.getUser();
    if (!storedUser) {
      setLocation("/");
      return;
    }
    setUser(storedUser);
    
    const allBooks = storage.getBooks();
    const userBooks = allBooks.filter(book => book.sellerEmail === storedUser.email);
    setMyListings(userBooks);
  }, [setLocation]);

  const handleMarkAsSold = (id: string) => {
    storage.updateBook(id, { isSold: true });
    const allBooks = storage.getBooks();
    const userBooks = allBooks.filter(book => book.sellerEmail === user?.email);
    setMyListings(userBooks);
    alert("판매완료로 처리되었습니다!");
  };

  const handleLogout = () => {
    storage.clearUser();
    setLocation("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onSellClick={() => setLocation("/")}
        onMyListingsClick={() => console.log("현재 페이지")}
        onLoginClick={() => setLocation("/")}
        onLogoClick={() => setLocation("/")}
        isAuthenticated={!!user}
        userEmail={user?.email}
        onLogout={handleLogout}
      />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">내 판매 책 관리</h1>

          {myListings.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg text-muted-foreground mb-4">
                  등록한 책이 없습니다
                </p>
                <Button onClick={() => setLocation("/")}>
                  책 등록하러 가기
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myListings.map((listing) => (
                <Card key={listing.id} data-testid={`card-listing-${listing.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg" data-testid={`text-listing-title-${listing.id}`}>
                        {listing.title}
                      </CardTitle>
                      <Badge
                        variant={listing.isSold ? "secondary" : "default"}
                        data-testid={`badge-status-${listing.id}`}
                      >
                        {listing.isSold ? "판매완료" : "판매중"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-sm text-muted-foreground" data-testid={`text-listing-course-${listing.id}`}>
                      {listing.courseName}
                    </div>
                    <div className="text-xl font-bold text-primary" data-testid={`text-listing-price-${listing.id}`}>
                      {listing.price.toLocaleString()}원
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" data-testid={`badge-condition-${listing.id}`}>
                        {listing.condition}
                      </Badge>
                      <Badge variant="outline" data-testid={`badge-date-${listing.id}`}>
                        {new Date(listing.createdAt).toLocaleDateString('ko-KR')}
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      variant={listing.isSold ? "outline" : "default"}
                      onClick={() => handleMarkAsSold(listing.id)}
                      disabled={listing.isSold}
                      data-testid={`button-mark-sold-${listing.id}`}
                    >
                      {listing.isSold ? "판매완료됨" : "판매완료"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer onAdSubmit={(data) => {
        const newAd = {
          id: Date.now().toString(),
          ...data,
          createdAt: new Date().toISOString(),
        };
        storage.addAd(newAd);
        alert("광고 신청이 접수되었습니다!");
      }} />
    </div>
  );
}
