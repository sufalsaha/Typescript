function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai...`;
  }
  return `Chai oder ${kind}`;
}

function serveChai(mag?: string) {
  if (mag) {
    return `Serving ${mag} chai...`;
  }
  return "Serving default chai...";
}

function oderChai(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return "small cutting chai...";
  }
  if (size === "medium" || size === "large") {
    return "make extra chai...";
  }

  return `make ${size} chai...`;
}

class KulhadChai {
  serve() {
    return "Serving kulhad chai  ...";
  }
}

class Cutting {
  serve() {
    return "Serving cutting chai  ...";
  }
}

function serve(chai: KulhadChai | Cutting) {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  }
}

type ChaiOder = {
  type: string;
  sugar: number;
};

function isChaiOder(obj: any): obj is ChaiOder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOder(item: ChaiOder | string) {
  if (isChaiOder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} sugar...`;
  }
  return `Serving custom chai ${item} `;
}

type MasalaChai = {
  type: "masala";
  spicelevel: number;
};

type GingerChai = {
  type: "ginger";
  amount: number;
};

type ElaichiChai = {
  type: "elaichi";
  aroma: number;
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

function MakeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return `Making masala chai with spice level ${order.spicelevel}...`;
      break;
    case "ginger":
      return `Making ginger chai with amount ${order.amount}...`;
      break;
    case "elaichi":
      return `Making elaichi chai with aroma ${order.aroma}...`;
  }
}

function brow(order: MasalaChai | GingerChai) {
  if ("spicelevel" in order) {
    return `Making masala chai `;
  }
}

function isStringArray(arr: unknown): arr is string[] {
  return Array.isArray(arr) && arr.every((item) => typeof item === "string");
}
