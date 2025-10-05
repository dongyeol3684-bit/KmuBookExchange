import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

interface Book {
  id: string;
  title: string;
  courseName: string;
  price: number;
  isSold: boolean;
  createdAt: string;
  sellerName: string;
  sellerEmail: string;
}

interface Ad {
  id: string;
  companyName: string;
  ceoName: string;
  phone: string;
  email: string;
  createdAt: string;
}

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { data: books = [], refetch: refetchBooks } = useQuery<Book[]>({
    queryKey: ["/api/books"],
    enabled: isLoggedIn,
    refetchInterval: 3000,
  });

  const { data: ads = [], refetch: refetchAds } = useQuery<Ad[]>({
    queryKey: ["/api/ads"],
    enabled: isLoggedIn,
    refetchInterval: 3000,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
    } else {
      alert("로그인 정보가 올바르지 않습니다.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>관리자 로그인</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-username">아이디</Label>
                <Input
                  id="admin-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                  data-testid="input-admin-username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">비밀번호</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  required
                  data-testid="input-admin-password"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation("/")}
                  data-testid="button-admin-back"
                >
                  돌아가기
                </Button>
                <Button type="submit" className="flex-1" data-testid="button-admin-login">
                  로그인
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">관리자 대시보드</h1>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              data-testid="button-admin-home"
            >
              홈으로
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setIsLoggedIn(false);
                setUsername("");
                setPassword("");
              }}
              data-testid="button-admin-logout"
            >
              로그아웃
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">전체 등록</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-listings">
                {books.length}건
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">판매중</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-listings">
                {books.filter((l) => !l.isSold).length}건
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">광고 신청</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-ad-requests">
                {ads.length}건
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="listings" className="w-full">
          <TabsList>
            <TabsTrigger value="listings" data-testid="tab-listings">
              책 판매 등록
            </TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">
              광고 신청
            </TabsTrigger>
          </TabsList>
          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <CardTitle>책 판매 등록 목록</CardTitle>
              </CardHeader>
              <CardContent>
                {books.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    등록된 책이 없습니다
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>등록일시</TableHead>
                        <TableHead>책 제목</TableHead>
                        <TableHead>판매자</TableHead>
                        <TableHead>이메일</TableHead>
                        <TableHead>가격</TableHead>
                        <TableHead>상태</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {books.map((listing) => (
                        <TableRow key={listing.id} data-testid={`row-listing-${listing.id}`}>
                          <TableCell>
                            {new Date(listing.createdAt).toLocaleString('ko-KR')}
                          </TableCell>
                          <TableCell className="font-medium">{listing.title}</TableCell>
                          <TableCell>{listing.sellerName}</TableCell>
                          <TableCell className="text-sm">{listing.sellerEmail}</TableCell>
                          <TableCell>{listing.price.toLocaleString()}원</TableCell>
                          <TableCell>
                            <Badge variant={listing.isSold ? "secondary" : "default"}>
                              {listing.isSold ? "판매완료" : "판매중"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="ads">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청 목록</CardTitle>
              </CardHeader>
              <CardContent>
                {ads.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    광고 신청이 없습니다
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>신청일시</TableHead>
                        <TableHead>기업명</TableHead>
                        <TableHead>대표자명</TableHead>
                        <TableHead>전화번호</TableHead>
                        <TableHead>이메일</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ads.map((ad) => (
                        <TableRow key={ad.id} data-testid={`row-ad-${ad.id}`}>
                          <TableCell>
                            {new Date(ad.createdAt).toLocaleString('ko-KR')}
                          </TableCell>
                          <TableCell className="font-medium">{ad.companyName}</TableCell>
                          <TableCell>{ad.ceoName}</TableCell>
                          <TableCell>{ad.phone}</TableCell>
                          <TableCell className="text-sm">{ad.email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
