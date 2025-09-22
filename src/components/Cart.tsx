import {
  Card,
  Table,
  InputNumber,
  Button,
  Typography,
  Alert,
  Empty,
} from "antd";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { type RootState } from "../store";

const { Text } = Typography;

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const handleDelete = (key: number) => {
    dispatch({ type: "REMOVE_CART", payload: key });
    setAlertMsg("Delete product successfully");

    // Ẩn alert sau 2 giây
    setTimeout(() => setAlertMsg(null), 2000);
  };

  const columns = [
    { title: "STT", dataIndex: "key", key: "key" },
    { title: "Name", dataIndex: "name", key: "name" },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `${price} USD`,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty: number) => <InputNumber min={1} value={qty} />,
    },
    {
      title: "Action",
      key: "action",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render: (record: any) => (
        <>
          <Button type="primary" size="small" style={{ marginRight: 8 }}>
            Update
          </Button>
          <Button danger size="small" onClick={() => handleDelete(record.key)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <Card title="Your Cart" headStyle={{ background: "#fdd" }}>
        {cart.length === 0 ? (
          <Empty description="Empty product in your cart" />
        ) : (
          <>
            <Table
              dataSource={cart}
              columns={columns}
              pagination={false}
              size="small"
              rowKey="key"
            />
            <Text style={{ display: "block", marginTop: 8 }}>
              There are <b>{cart.length}</b> items in your shopping cart.
            </Text>
            <Text strong style={{ color: "red", float: "right", marginTop: 8 }}>
              {total} USD
            </Text>
          </>
        )}
      </Card>

      {alertMsg && (
        <Alert
          message={alertMsg}
          type={alertMsg.includes("Delete") ? "error" : "success"}
          showIcon
          style={{ marginTop: 16 }}
        />
      )}
    </div>
  );
};

export default Cart;
