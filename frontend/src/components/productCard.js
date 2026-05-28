function ProductCard({ product, addToCart }) {

    return (

        <div
            style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                backgroundColor: "white"
            }}
        >

            <img
                src={product.image}
                alt={product.name}
                style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "10px"
                }}
            />

            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <h3>₹{product.price}</h3>

            <button
                onClick={() => addToCart(product)}
                style={{
                    padding: "10px 20px",
                    backgroundColor: "black",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
            >
                Add To Cart
            </button>

        </div>
    );
}

export default ProductCard;