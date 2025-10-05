import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

export interface Book {
  id: string;
  title: string;
  courseName: string;
  department: string;
  price: number;
  condition: string;
  imageUrl?: string;
  sellerName: string;
  sellerStudentId: string;
  sellerEmail?: string;
  sellerPhone?: string;
  isSold?: boolean;
}

interface BookCardProps {
  book: Book;
  onPurchaseClick: (book: Book) => void;
}

export default function BookCard({ book, onPurchaseClick }: BookCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-book-${book.id}`}>
      <div className="aspect-[3/4] bg-muted relative overflow-hidden">
        {book.imageUrl ? (
          <img
            src={book.imageUrl}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-muted-foreground" />
          </div>
        )}
        {book.isSold && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              판매완료
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4 space-y-2">
        <div className="space-y-1">
          <h3 className="font-semibold text-lg line-clamp-2" data-testid={`text-book-title-${book.id}`}>
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground" data-testid={`text-book-course-${book.id}`}>
            {book.courseName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" data-testid={`badge-department-${book.id}`}>
            {book.department}
          </Badge>
          <Badge variant="outline" data-testid={`badge-condition-${book.id}`}>
            {book.condition}
          </Badge>
        </div>
        <div className="text-2xl font-bold text-primary" data-testid={`text-price-${book.id}`}>
          {book.price.toLocaleString()}원
        </div>
        <div className="text-xs text-muted-foreground" data-testid={`text-seller-${book.id}`}>
          판매자: {book.sellerName} ({book.sellerStudentId.slice(0, 4)}****)
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={() => onPurchaseClick(book)}
          disabled={book.isSold}
          data-testid={`button-purchase-${book.id}`}
        >
          {book.isSold ? "판매완료" : "구매하기"}
        </Button>
      </CardFooter>
    </Card>
  );
}
