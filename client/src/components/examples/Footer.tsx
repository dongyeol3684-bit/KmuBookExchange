import Footer from "../Footer";

export default function FooterExample() {
  return (
    <Footer
      onAdSubmit={(data) => console.log("광고 신청:", data)}
    />
  );
}
