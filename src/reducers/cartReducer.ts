export interface CartItem {
  key: number;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}

const savedCart = localStorage.getItem("cart");
const initialState: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

type Action =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_CART"; payload: number };

export const cartReducer = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload;
      const existing = state.find((p) => p.key === item.key);

      if (existing) {
        if (existing.quantity + 1 > existing.stock) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }
        const updated = state.map((p) =>
          p.key === item.key ? { ...p, quantity: p.quantity + 1 } : p
        );
        localStorage.setItem("cart", JSON.stringify(updated));
        return updated;
      } else {
        const updated = [...state, { ...item, quantity: 1 }];
        localStorage.setItem("cart", JSON.stringify(updated));
        return updated;
      }
    }
    case "REMOVE_CART": {
      const updated = state.filter((p) => p.key !== action.payload);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    }
    default:
      return state;
  }
};
