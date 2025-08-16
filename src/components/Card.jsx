import { TbListDetails, TbShoppingBagCheck } from "react-icons/tb";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";

import { productQuantity, shortenText } from "../helper/helper";

import styles from "./Card.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, decrease, increase, removeItem } from "../features/cart/caerSlice";

// import { useCart } from "../context/CartContext";

function Card({ data }) {
  const { id, title, image, price } = data;

  // const [state, dispatch] = useCart();
  const state = useSelector((store) => store.cart);
  const dispatch = useDispatch();

  const quantity = productQuantity(state, id);
  // const quantity = 0;

  // const clickHandler = (type) => {
  //   // dispatch({ type, payload: data });
  // };

  return (
    <div className={styles.card}>
      <div>
        <img src={image} alt={title} style={{ width: "150px" }} />
        <h3>{shortenText(title)}</h3>
        <p>{price} $</p>
      </div>
      <div className={styles.action}>
        <Link to={`/products/${id}`}>
          <TbListDetails />
        </Link>

        <div>
          {quantity == 1 && (
            <button onClick={() => dispatch(removeItem(data))}>
              <MdDeleteOutline />
            </button>
          )}
          {quantity > 1 && (
            <button onClick={() => dispatch(decrease(data))}>-</button>
          )}

          {!!quantity && <span>{quantity}</span>}

          {quantity == 0 ? (
            <button onClick={() => dispatch(addItem(data))}>
              <TbShoppingBagCheck />
            </button>
          ) : (
            <button onClick={() => dispatch(increase(data))}>+</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
