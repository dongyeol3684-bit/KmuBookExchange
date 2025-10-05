import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import type { Book } from "./BookCard";

interface PurchaseContactModalProps {
  open: boolean;
  onClose: () => void;
  book: Book | null;
  sellerEmail?: string;
  sellerPhone?: string;
}

export default function PurchaseContactModal({
  open,
  onClose,
  book,
  sellerEmail,
  sellerPhone,
}: PurchaseContactModalProps) {
  if (!book) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-purchase-contact">
        <DialogHeader>
          <DialogTitle>판매자 연락처</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold" data-testid="text-contact-book-title">
              {book.title}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid="text-contact-price">
              {book.price.toLocaleString()}원
            </p>
          </div>

          <div className="border rounded-lg p-4 space-y-3">
            <div className="space-y-1">
              <p className="text-sm font-medium">판매자 정보</p>
              <div className="text-sm">
                <span className="text-muted-foreground">이름:</span>{" "}
                <span data-testid="text-contact-seller-name">{book.sellerName}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">학번:</span>{" "}
                <span data-testid="text-contact-seller-id">{book.sellerStudentId}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">학과:</span>{" "}
                <span data-testid="text-contact-department">{book.department}</span>
              </div>
            </div>

            <div className="pt-2 border-t space-y-2">
              {sellerEmail && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`mailto:${sellerEmail}`}
                    className="text-sm hover:underline text-primary"
                    data-testid="link-seller-email"
                  >
                    {sellerEmail}
                  </a>
                </div>
              )}
              {sellerPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`tel:${sellerPhone}`}
                    className="text-sm hover:underline text-primary"
                    data-testid="link-seller-phone"
                  >
                    {sellerPhone}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {sellerPhone && (
              <Button
                className="flex-1"
                onClick={() => window.location.href = `tel:${sellerPhone}`}
                data-testid="button-call-seller"
              >
                <Phone className="h-4 w-4 mr-2" />
                전화하기
              </Button>
            )}
            {sellerEmail && (
              <Button
                className="flex-1"
                variant="outline"
                onClick={() => window.location.href = `mailto:${sellerEmail}`}
                data-testid="button-email-seller"
              >
                <Mail className="h-4 w-4 mr-2" />
                이메일
              </Button>
            )}
          </div>

          <p className="text-xs text-muted-foreground text-center">
            💡 안전한 거래를 위해 학교 내에서 직거래를 권장합니다
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
