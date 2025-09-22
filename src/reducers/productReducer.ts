export interface Product {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
  stock: number;
}

const initialState: Product[] = [
  {
    id: 1,
    name: "Pizza",
    price: 30,
    img: "https://amthuctaybac.net/wp-content/uploads/2022/03/4-1.png",
    desc: "Món pizza ngon tuyệt",
    stock: 5,
  },
  {
    id: 2,
    name: "Hamburger",
    price: 15,
    img: "https://amthuctaybac.net/wp-content/uploads/2022/03/4-1.png",
    desc: "Hamburger thơm ngon",
    stock: 10,
  },
  {
    id: 3,
    name: "Bread",
    price: 20,
    img: "https://amthuctaybac.net/wp-content/uploads/2022/03/4-1.png",
    desc: "Bánh mì giòn rụm",
    stock: 8,
  },
  {
    id: 4,
    name: "Cake",
    price: 10,
    img: "https://amthuctaybac.net/wp-content/uploads/2022/03/4-1.png",
    desc: "Bánh ngọt hấp dẫn",
    stock: 4,
  },
];

type Action = {
  type: string;
  payload?: Partial<Product>;
};

export const productReducer = (state = initialState, action: Action) => {
  switch (action.type) {
    default:
      return state;
  }
};
