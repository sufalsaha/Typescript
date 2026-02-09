const chai = { name: "masala chai", price: 20, isHot: true };

let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = { name: "ginger chai", price: 25, isHot: true };

type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};

const adrakChai: Tea = {
  name: "adrak chai",
  price: 30,
  ingredients: ["tea leaves", "ginger", "milk", "sugar"],
};

type Cup = { size: string };

let smallCup: Cup = { size: "200ml" };

let bigCup = { size: "500ml", material: "steel" };

smallCup = bigCup;

type Brow = { brewTime: number };

const coffee = { brewTime: 5, type: "Arabica" };

const chaiBrew: Brow = coffee;

type User = {
  username: string;
  Password: string;
};

const u1: User = { username: "sufal", Password: "123" };

type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: string;
  items: Item[];
  address: Address;
};

type Chai = { name: string; price: number; isHot: boolean };

const updateChai = (updates: Partial<Chai>) => {
  console.log("updating chai with ", updates);
};

updateChai({ price: 25 });
updateChai({ isHot: false });
updateChai({});

type ChaiOrder = { name: string; quantity: number };

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(order);
};
placeOrder({ name: "masala chai", quantity: 2 });

type Chai1 = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type BasicChaiInfo = Pick<Chai1, "name" | "price">;

const chaiInfo: BasicChaiInfo = { name: "masala chai", price: 20 };

type Chai2 = {
  name: string;
  price: number;
  isHot: boolean;
  secretingredients: string;
};

type PublicChai = Omit<Chai2, "secretingredients">;
