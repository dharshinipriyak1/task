
const ProductCard = ({ product, addToCart, inCart }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        width: "200px",
        textAlign: "center",
        borderRadius: "10px"
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "autofit",
          borderRadius: "8px"
        }}

      />
      <h3>{product.name}</h3>
      <strong>${product.price}</strong>
      <p>{product.description}</p>
      <p>{product.category}</p>
      <strong>{product.rating}★</strong>
      <button onClick={() => addToCart(product)} disabled={inCart}>
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;
