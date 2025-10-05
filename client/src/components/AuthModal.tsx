import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onLogin?: (email: string, password: string) => void;
  onSignup?: (email: string, password: string, name: string, studentId: string, department: string, phone: string) => void;
}

export default function AuthModal({ open, onClose, onLogin, onSignup }: AuthModalProps) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupStudentId, setSignupStudentId] = useState("");
  const [signupDepartment, setSignupDepartment] = useState("");
  const [signupPhone, setSignupPhone] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin?.(loginEmail, loginPassword);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupEmail.endsWith("@kookmin.ac.kr")) {
      alert("국민대학교 이메일(@kookmin.ac.kr)을 사용해주세요.");
      return;
    }
    onSignup?.(signupEmail, signupPassword, signupName, signupStudentId, signupDepartment, signupPhone);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-auth">
        <DialogHeader>
          <DialogTitle>국민대 중고책방</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login" data-testid="tab-login">로그인</TabsTrigger>
            <TabsTrigger value="signup" data-testid="tab-signup">회원가입</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">이메일</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="student@kookmin.ac.kr"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  data-testid="input-login-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">비밀번호</Label>
                <Input
                  id="login-password"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  data-testid="input-login-password"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-login-submit">
                로그인
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email">
                  이메일 <span className="text-xs text-muted-foreground">(@kookmin.ac.kr)</span>
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="student@kookmin.ac.kr"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  data-testid="input-signup-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">비밀번호</Label>
                <Input
                  id="signup-password"
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  data-testid="input-signup-password"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-name">이름</Label>
                <Input
                  id="signup-name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                  data-testid="input-signup-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-student-id">학번</Label>
                <Input
                  id="signup-student-id"
                  placeholder="20210000"
                  value={signupStudentId}
                  onChange={(e) => setSignupStudentId(e.target.value)}
                  required
                  data-testid="input-signup-student-id"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-department">학과</Label>
                <Input
                  id="signup-department"
                  placeholder="소프트웨어학부"
                  value={signupDepartment}
                  onChange={(e) => setSignupDepartment(e.target.value)}
                  required
                  data-testid="input-signup-department"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-phone">전화번호</Label>
                <Input
                  id="signup-phone"
                  placeholder="010-0000-0000"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  required
                  data-testid="input-signup-phone"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-signup-submit">
                가입하기
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
