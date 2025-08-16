import { useDispatch, useSelector } from "react-redux";
import BasketCart from "../components/BasketCart";
import BasketSideBar from "../components/BasketSideBar";

import styles from "./CheckoutPage.module.css";

function CheckOutPage() {
  const state = useSelector((store) => store.cart);

  if (!state.itemsCounter) {
    return (
      <div>
        <p>Empty</p>
      </div>
    );
  }
  return (
    <div className={styles.container}>
      <BasketSideBar state={state} />
      <div className={styles.products}>
        {state.selectedItems.map((product) => (
          <BasketCart key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
}

export default CheckOutPage;
