import { Row, Col, Typography } from "antd";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const { Title } = Typography;

const App = () => {
  return (
    <div style={{ padding: 20 }}>
      <Title level={2}>Shopping Cart</Title>
      <Row gutter={16}>
        <Col span={14}>
          <ProductList />
        </Col>
        <Col span={10}>
          <Cart />
        </Col>
      </Row>
    </div>
  );
};

export default App;
