import PurchaseContactModal from "../PurchaseContactModal";

export default function PurchaseContactModalExample() {
  const sampleBook = {
    id: "1",
    title: "자료구조와 알고리즘",
    courseName: "자료구조",
    department: "소프트웨어학부",
    price: 15000,
    condition: "상",
    sellerName: "김국민",
    sellerStudentId: "20210001",
  };

  return (
    <PurchaseContactModal
      open={true}
      onClose={() => console.log("모달 닫기")}
      book={sampleBook}
      sellerEmail="seller@kookmin.ac.kr"
      sellerPhone="010-1234-5678"
    />
  );
}
