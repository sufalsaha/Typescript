const chaiFlavours: string[] = ["Strawberry", "Chocolate", "Vanilla", "Mint"];

const chaiPrice: number[] = [20, 25, 30, 35];

const rating: Array<number> = [4.5, 4.0, 3.5, 5.0];

type Chai = {
  name: string;
  price: number;
};

const menu: Chai[] = [
  { name: "Strawberry", price: 20 },
  { name: "Chocolate", price: 25 },
  { name: "Vanilla", price: 30 },
  { name: "Mint", price: 35 },
];

const cities: readonly string[] = ["Delhi", "Mumbai", "Bangalore", "Chennai"];

const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

let ChaiTuple: [string, number];

ChaiTuple = ["Green Tea", 25];

let userInfo: [string, number, boolean?];

userInfo = ["John Doe", 30, true];

userInfo = ["Jane Doe", 25];

const location: readonly [number, number] = [40.7128, 74.006];

const chaiItems: [name: string, price: number] = ["Green Tea", 25];

enum ChaiSize {
  Small,
  Medium,
  Large,
}

const size: ChaiSize = ChaiSize.Medium;

enum Status {
  Pending = 100,
  InProgress,
  Completed,
}

enum ChaiType {
  MASALA = "Masala",
  GREEN = "Green",
  BLACK = "Black",
}

function makeChai(type: ChaiType) {
  console.log(`Making ${type} chai`);
}

makeChai(ChaiType.GREEN);

enum RandomEnum {
  ID = 1,
  NAME = "John",
}

const enum Sugars {
  low = 1,
  medium = 2,
  high = 3,
}

let t: [string, number] = ["chai", 42];
t.push("extra"); // Allowed, but not recommended due to potential issues with tuple types
