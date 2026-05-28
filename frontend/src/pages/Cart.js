import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {

    const { cart, removeFromCart } = useContext(CartContext);

    const totalPrice = cart.reduce(
        (total, item) => total + item.price,
        0
    );

    return (

        <div>

            <h1>Shopping Cart</h1>

            {
                cart.length === 0 ? (

                    <h3>Cart is Empty</h3>

                ) : (

                    cart.map((item, index) => (

                        <div
                            key={index}
                            style={{
                                border: "1px solid gray",
                                margin: "10px",
                                padding: "10px"
                            }}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                                width="120"
                            />

                            <h3>{item.name}</h3>

                            <p>₹{item.price}</p>

                            <button
                                onClick={() => removeFromCart(index)}
                            >
                                Remove
                            </button>

                        </div>
                    ))
                )
            }

            <h2>Total: ₹{totalPrice}</h2>

            {
                cart.length > 0 && (

                    <Link to="/checkout">

                        <button>
                            Proceed To Checkout
                        </button>

                    </Link>
                )
            }

        </div>
    );
}

export default Cart;