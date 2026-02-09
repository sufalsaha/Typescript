function makeChai(type: string, cups: number) {
  console.log(`Making ${cups} cups of ${type}`);
}

makeChai("green tea", 2);

function getChaiPrice(): number {
  return 25;
}

function makrOrder(ordr: string) {
  if (!ordr) return null;

  return ordr;
}

function logChai(): void {
  console.log("Chai is ready");
}

// function orderChai(type?: string) {

// }

function orderChai(type: string = "green tea") {
  console.log(`Ordering ${type} chai`);
}

function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "medium" | "large";
}) {
  return 4;
}
