import { combineReducers, createStore } from "redux";
import { productReducer } from "../reducers/productReducer";
import { cartReducer } from "../reducers/cartReducer";

const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
});

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export default store;
