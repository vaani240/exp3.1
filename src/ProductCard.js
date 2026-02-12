function ProductCard({ name, price, inStock }) {
  return (
    <div
      style={{
        width: "220px",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          height: "100px",
          backgroundColor: "#eee",
          borderRadius: "8px",
          marginBottom: "10px",
        }}
      >
        Image
      </div>

      <h3>{name}</h3>
      <p>${price.toFixed(2)}</p>

      <span
        style={{
          color: inStock ? "green" : "red",
          fontWeight: "bold",
        }}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;
