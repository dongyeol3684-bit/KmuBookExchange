import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      onSellClick={() => console.log("판매하기 clicked")}
      onMyListingsClick={() => console.log("판매 책 관리 clicked")}
      onLoginClick={() => console.log("로그인 clicked")}
      onLogoClick={() => console.log("로고 clicked")}
      isAuthenticated={true}
      userEmail="student@kookmin.ac.kr"
      onLogout={() => console.log("로그아웃 clicked")}
    />
  );
}
