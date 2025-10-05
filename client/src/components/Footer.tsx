import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface FooterProps {
  onAdSubmit?: (data: {
    companyName: string;
    ceoName: string;
    phone: string;
    email: string;
  }) => void;
}

export default function Footer({ onAdSubmit }: FooterProps) {
  const [companyName, setCompanyName] = useState("");
  const [ceoName, setCeoName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdSubmit?.({ companyName, ceoName, phone, email });
    setCompanyName("");
    setCeoName("");
    setPhone("");
    setEmail("");
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-lg">국민대 중고책방</h3>
            <p className="text-sm text-muted-foreground">
              국민대학교 학생들을 위한<br />
              안전한 전공서적 거래 플랫폼
            </p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>📧 support@kookminbooks.com</p>
              <p>💡 안전거래 팁: 학교 내 직거래 권장</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold">광고 문의</h3>
            <p className="text-sm text-muted-foreground">
              국민대 중고책방에 광고를 게재하고<br />
              학생들에게 귀사의 서비스를 알려보세요
            </p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>✓ 월 10만명 이상의 학생 방문</li>
              <li>✓ 합리적인 광고 비용</li>
              <li>✓ 타겟 마케팅 가능</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold">광고 신청</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="company" className="text-xs">
                  기업명
                </Label>
                <Input
                  id="company"
                  size={1}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="회사명"
                  required
                  data-testid="input-ad-company"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="ceo" className="text-xs">
                  대표자명
                </Label>
                <Input
                  id="ceo"
                  size={1}
                  value={ceoName}
                  onChange={(e) => setCeoName(e.target.value)}
                  placeholder="대표자명"
                  required
                  data-testid="input-ad-ceo"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="ad-phone" className="text-xs">
                  전화번호
                </Label>
                <Input
                  id="ad-phone"
                  size={1}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  required
                  data-testid="input-ad-phone"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="ad-email" className="text-xs">
                  이메일
                </Label>
                <Input
                  id="ad-email"
                  type="email"
                  size={1}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="company@example.com"
                  required
                  data-testid="input-ad-email"
                />
              </div>
              <Button type="submit" className="w-full" size="sm" data-testid="button-ad-submit">
                신청하기
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-xs text-muted-foreground">
          <p>© 2025 국민대 중고책방. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
