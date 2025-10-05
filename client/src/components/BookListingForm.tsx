import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, X } from "lucide-react";
import { useState } from "react";

export interface BookListingFormData {
  title: string;
  courseName: string;
  department: string;
  price: string;
  condition: string;
  description: string;
  image?: File;
}

interface BookListingFormProps {
  onSubmit: (data: BookListingFormData) => void;
  onCancel: () => void;
  userEmail?: string;
  userName?: string;
  userStudentId?: string;
  userPhone?: string;
}

export default function BookListingForm({
  onSubmit,
  onCancel,
  userEmail,
  userName,
  userStudentId,
  userPhone,
}: BookListingFormProps) {
  const [title, setTitle] = useState("");
  const [courseName, setCourseName] = useState("");
  const [department, setDepartment] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | undefined>();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(undefined);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      courseName,
      department,
      price,
      condition,
      description,
      image: imageFile,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">책 판매 등록</h2>
        
        <div className="space-y-2">
          <Label htmlFor="image">책 사진</Label>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover-elevate">
            {imagePreview ? (
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-h-48 rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2"
                  onClick={handleRemoveImage}
                  data-testid="button-remove-image"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <label
                htmlFor="image"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  클릭하여 사진 등록
                </span>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                  data-testid="input-image"
                />
              </label>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="title">책 제목 *</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 자료구조와 알고리즘"
            required
            data-testid="input-title"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="courseName">과목명 *</Label>
          <Input
            id="courseName"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="예: 자료구조"
            required
            data-testid="input-course-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="department">학과 *</Label>
          <Input
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="예: 소프트웨어학부"
            required
            data-testid="input-department"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">판매 가격 (원) *</Label>
          <Input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="15000"
            required
            data-testid="input-price"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="condition">상태 *</Label>
          <Select value={condition} onValueChange={setCondition} required>
            <SelectTrigger id="condition" data-testid="select-condition">
              <SelectValue placeholder="책 상태를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="상">상 (거의 새책)</SelectItem>
              <SelectItem value="중">중 (사용감 있음)</SelectItem>
              <SelectItem value="하">하 (필기/손상 있음)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">설명</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="책의 상태나 특이사항을 입력하세요"
            rows={4}
            data-testid="textarea-description"
          />
        </div>

        <div className="border rounded-lg p-4 bg-muted/50 space-y-2">
          <h3 className="font-semibold text-sm">판매자 정보</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">이름:</span>{" "}
              <span data-testid="text-seller-name">{userName || "-"}</span>
            </div>
            <div>
              <span className="text-muted-foreground">학번:</span>{" "}
              <span data-testid="text-seller-student-id">{userStudentId || "-"}</span>
            </div>
            <div>
              <span className="text-muted-foreground">이메일:</span>{" "}
              <span data-testid="text-seller-email">{userEmail || "-"}</span>
            </div>
            <div>
              <span className="text-muted-foreground">연락처:</span>{" "}
              <span data-testid="text-seller-phone">{userPhone || "-"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-testid="button-cancel"
        >
          취소
        </Button>
        <Button type="submit" data-testid="button-submit">
          등록하기
        </Button>
      </div>
    </form>
  );
}
