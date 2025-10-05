import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { BookOpen } from "lucide-react";

interface MyListing {
  id: string;
  title: string;
  courseName: string;
  price: number;
  condition: string;
  isSold: boolean;
  createdAt: string;
}

export default function MyListingsPage() {
  const [, setLocation] = useLocation();
  const [listings, setListings] = useState<MyListing[]>([
    {
      id: "1",
      title: "자료구조와 알고리즘",
      courseName: "자료구조",
      price: 15000,
      condition: "상",
      isSold: false,
      createdAt: "2025-01-15",
    },
    {
      id: "2",
      title: "운영체제론",
      courseName: "운영체제",
      price: 18000,
      condition: "중",
      isSold: false,
      createdAt: "2025-01-14",
    },
  ]);

  const handleMarkAsSold = (id: string) => {
    setListings(
      listings.map((listing) =>
        listing.id === id ? { ...listing, isSold: true } : listing
      )
    );
    console.log(`책 ${id} 판매완료 처리`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onSellClick={() => console.log("판매하기")}
        onMyListingsClick={() => console.log("판매 책 관리")}
        onLoginClick={() => console.log("로그인")}
        onLogoClick={() => setLocation("/")}
        isAuthenticated={true}
        userEmail="student@kookmin.ac.kr"
        onLogout={() => setLocation("/")}
      />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">내 판매 책 관리</h1>

          {listings.length === 0 ? (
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
              {listings.map((listing) => (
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
                        {listing.createdAt}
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

      <Footer onAdSubmit={(data) => console.log("광고 신청:", data)} />
    </div>
  );
}
