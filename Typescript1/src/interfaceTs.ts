type ChaiOrder = {
  type: string;
  sugar: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {
  console.log(order);
}

function serveChai(order: ChaiOrder) {
  console.log(order);
}

type TeaRecipe = {
  water: number;
  milk: number;
};

class MasalaChai implements TeaRecipe {
  water = 100;
  milk = 50;
}

interface CupSize {
  size: "small" | "medium" | "large";
}

class chai implements CupSize {
  size: "small" | "medium" | "large" = "medium";
}

// type Response = { ok: true } | { ok: false };

// class MyResponse implements Response {
//   ok: true = true;
// }

type TeaType = "masala" | "ginger" | "lemon";

function orderChai(t: TeaType) {
  console.log(`Ordering ${t} chai...`);
}

type BasChai = { teaLeaves: number };
type Extra = { masala: number };

type MasalaChaiRecipe = BasChai & Extra;

const cup: MasalaChaiRecipe = {
  teaLeaves: 2,
  masala: 1,
};

type User = { username: string; bio?: string };

const u1: User = { username: "sufal" };
const u2: User = { username: "sufal", bio: "I am a chai lover" };

type Config = { readonly appName: string; version: string };

const cfg: Config = { appName: "chaiApp", version: "1.0" };
cfg.version = "1.1";
