import BookCard from "../BookCard";

export default function BookCardExample() {
  const sampleBook = {
    id: "1",
    title: "자료구조와 알고리즘",
    courseName: "자료구조",
    department: "소프트웨어학부",
    price: 15000,
    condition: "상",
    sellerName: "김국민",
    sellerStudentId: "20210001",
    isSold: false,
  };

  return (
    <div className="max-w-xs">
      <BookCard
        book={sampleBook}
        onPurchaseClick={(book) => console.log("구매하기:", book)}
      />
    </div>
  );
}
