import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <p>ID sản phẩm: {productId}</p>
      <button onClick={() => navigate("/san-pham")}>⬅ Quay lại danh sách</button>
    </div>
  );
};

export default ProductDetail;
