import BookListingForm from "../BookListingForm";

export default function BookListingFormExample() {
  return (
    <div className="p-4">
      <BookListingForm
        onSubmit={(data) => console.log("폼 제출:", data)}
        onCancel={() => console.log("취소")}
        userEmail="student@kookmin.ac.kr"
        userName="김국민"
        userStudentId="20210001"
        userPhone="010-1234-5678"
      />
    </div>
  );
}
