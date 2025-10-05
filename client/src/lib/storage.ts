export interface UserData {
  email: string;
  name: string;
  studentId: string;
  department: string;
  phone: string;
}

export interface BookListing {
  id: string;
  title: string;
  courseName: string;
  department: string;
  price: number;
  condition: string;
  description: string;
  imageUrl?: string;
  sellerName: string;
  sellerEmail: string;
  sellerStudentId: string;
  sellerPhone: string;
  isSold: boolean;
  createdAt: string;
}

export interface AdRequest {
  id: string;
  companyName: string;
  ceoName: string;
  phone: string;
  email: string;
  createdAt: string;
}

const STORAGE_KEYS = {
  USER: 'kookmin_books_user',
  BOOKS: 'kookmin_books_listings',
  ADS: 'kookmin_books_ads',
};

export const storage = {
  getUser(): UserData | null {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  setUser(user: UserData) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  clearUser() {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getBooks(): BookListing[] {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
    return data ? JSON.parse(data) : [];
  },

  addBook(book: BookListing) {
    const books = this.getBooks();
    books.unshift(book);
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
  },

  updateBook(id: string, updates: Partial<BookListing>) {
    const books = this.getBooks();
    const index = books.findIndex(b => b.id === id);
    if (index !== -1) {
      books[index] = { ...books[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    }
  },

  getAds(): AdRequest[] {
    const data = localStorage.getItem(STORAGE_KEYS.ADS);
    return data ? JSON.parse(data) : [];
  },

  addAd(ad: AdRequest) {
    const ads = this.getAds();
    ads.unshift(ad);
    localStorage.setItem(STORAGE_KEYS.ADS, JSON.stringify(ads));
  },
};
