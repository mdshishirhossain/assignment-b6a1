const formatValue = (
  value: string | number | boolean
): string | number | boolean => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};

const getLength = (value: unknown): number | undefined => {
  if (Array.isArray(value)) {
    return value.length;
  } else if (typeof value === "string") {
    return value.length;
  } else {
    return undefined;
  }
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type Books = {
  title: string;
  rating: number;
};

const filterByRating = (input: Books[]): Books[] => {
  const filteredBooks = input.filter((book) => book.rating >= 4);

  return filteredBooks;
};

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
const filterActiveUsers = (value: User[]): User[] => {
  return value.filter((user) => user.isActive);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (value: Book): void => {
  console.log(
    `Title: ${value.title}, Author: ${value.author}, Published: ${
      value.publishedYear
    }, Available: ${value.isAvailable ? "Yes" : "NO"}`
  );
};

const getUniqueValues = <T>(arr1: T[], arr2: T[]): T[] => {
  const uniqueValues: T[] = [];
  let index = 0;

  for (let i = 0; i < arr1.length; i++) {
    let isMatched = false;
    for (let j = 0; j < uniqueValues.length; j++) {
      if (arr1[i] === uniqueValues[j]) {
        isMatched = true;
        break;
      }
    }

    if (isMatched === false) {
      uniqueValues[index] = arr1[i];
      index++;
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    let isMatched = false;
    for (let j = 0; j < uniqueValues.length; j++) {
      if (arr2[i] === uniqueValues[j]) {
        isMatched = true;
        break;
      }
    }

    if (isMatched === false) {
      uniqueValues[index] = arr2[i];
      index++;
    }
  }

  return uniqueValues;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Product[]): number => {
  let totalPrice = 0;

  products.forEach((item) => {
    if (item.discount) {
      let discountedAmount = item.price * (item.discount / 100);
      totalPrice += (item.price - discountedAmount) * item.quantity;
    } else {
      totalPrice += item.price * item.quantity;
    }
  });

  return totalPrice;
};
