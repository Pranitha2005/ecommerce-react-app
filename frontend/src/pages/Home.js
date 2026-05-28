import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { CartContext } from "../context/CartContext";

function Home() {

    const [products, setProducts] = useState([]);

    const { addToCart } = useContext(CartContext);

    useEffect(() => {

        axios
            .get("http://localhost:5000/api/products")
            .then((res) => setProducts(res.data))
            .catch((err) => console.log(err));

    }, []);

    return (

        <div>

            <h1>Products</h1>

            <div className="products">

                {
                    products.map((product) => (

                        <div
                            key={product._id}
                            className="card"
                        >

                            <img
                                src={product.image}
                                alt={product.name}
                                width="200"
                            />

                            <h3>{product.name}</h3>

                            <p>₹{product.price}</p>

                            <button
                                onClick={() => addToCart(product)}
                            >
                                Add To Cart
                            </button>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Home;