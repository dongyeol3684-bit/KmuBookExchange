import AuthModal from "../AuthModal";

export default function AuthModalExample() {
  return (
    <AuthModal
      open={true}
      onClose={() => console.log("모달 닫기")}
      onLogin={(email, password) => console.log("로그인:", email, password)}
      onSignup={(email, password, name, studentId, department, phone) =>
        console.log("회원가입:", { email, password, name, studentId, department, phone })
      }
    />
  );
}
