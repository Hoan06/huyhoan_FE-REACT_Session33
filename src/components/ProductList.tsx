import { Card, List, InputNumber, Tag, message } from "antd";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";

const ProductList = () => {
  const products = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const addToCart = (item: any) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        key: item.id,
        name: item.name,
        price: item.price,
        stock: item.stock,
      },
    });
    message.success("Đã thêm sản phẩm vào giỏ hàng");
  };

  return (
    <Card
      title="List Products"
      headStyle={{ background: "#1677ff", color: "#fff" }}
    >
      <List
        itemLayout="horizontal"
        dataSource={products}
        renderItem={(item) => (
          <List.Item
            extra={
              <InputNumber min={1} defaultValue={1} style={{ width: 60 }} />
            }
          >
            <List.Item.Meta
              avatar={
                <img style={{ width: "50px" }} src={item.img} alt={item.name} />
              }
              title={item.name}
              description={item.desc}
            />
            <Tag
              color="orange"
              style={{ cursor: "pointer" }}
              onClick={() => addToCart(item)}
            >
              {item.price} USD
            </Tag>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default ProductList;
