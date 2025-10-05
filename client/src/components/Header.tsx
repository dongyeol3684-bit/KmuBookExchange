import { Button } from "@/components/ui/button";
import { BookOpen, Menu } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onSellClick: () => void;
  onMyListingsClick: () => void;
  onLoginClick: () => void;
  onLogoClick: () => void;
  isAuthenticated?: boolean;
  userEmail?: string;
  onLogout?: () => void;
}

export default function Header({
  onSellClick,
  onMyListingsClick,
  onLoginClick,
  onLogoClick,
  isAuthenticated = false,
  userEmail,
  onLogout,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1"
          data-testid="button-logo"
        >
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">국민대 중고책방</span>
        </button>

        <nav className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={onSellClick}
            data-testid="button-sell"
          >
            판매하기
          </Button>
          {isAuthenticated && (
            <Button
              variant="ghost"
              onClick={onMyListingsClick}
              data-testid="button-my-listings"
            >
              판매 책 관리
            </Button>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground" data-testid="text-user-email">
                {userEmail}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                data-testid="button-logout"
              >
                로그아웃
              </Button>
            </div>
          ) : (
            <Button onClick={onLoginClick} data-testid="button-login">
              로그인
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-card p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={() => {
              onSellClick();
              setMobileMenuOpen(false);
            }}
            data-testid="button-mobile-sell"
          >
            판매하기
          </Button>
          {isAuthenticated && (
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                onMyListingsClick();
                setMobileMenuOpen(false);
              }}
              data-testid="button-mobile-my-listings"
            >
              판매 책 관리
            </Button>
          )}
          {isAuthenticated ? (
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground px-3" data-testid="text-mobile-user-email">
                {userEmail}
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  onLogout?.();
                  setMobileMenuOpen(false);
                }}
                data-testid="button-mobile-logout"
              >
                로그아웃
              </Button>
            </div>
          ) : (
            <Button
              className="w-full"
              onClick={() => {
                onLoginClick();
                setMobileMenuOpen(false);
              }}
              data-testid="button-mobile-login"
            >
              로그인
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
