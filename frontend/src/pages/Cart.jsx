import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncUpdateUser } from "../store/actions/userActions";

const Cart = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const IncreseQntHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    copyuser.cart[index] = {
      ...copyuser.cart[index],
      quantity: copyuser.cart[index].quantity + 1,
    };
    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const DecreseQntHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    if (users.cart[index].quantity > 0) {
      copyuser.cart[index] = {
        ...copyuser.cart[index],
        quantity: copyuser.cart[index].quantity - 1,
      };
    } else {
      copyuser.cart.splice(index, 1)
    }
    console.log(copyuser);
    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const cartItems = users.cart.map((c, index) => {
    return (
      <li
        className="flex items-center justify-between mb-10 px-4 bg-gray-700 rounded"
        key={c.product.id}
      >
        <img
          className="mr-10 w-[25vmax] h-[25vmax] object-cover m-4"
          src={c.product.image}
          alt=""
        />
        <span>{c.product.title}</span>
        <span>{c.product.price}</span>
        <p>
          <button
            onClick={() => DecreseQntHandler(index, c)}
            className="text-xl"
          >
            -
          </button>
          <span className="mx-3 p-1 bg-gray-700 rounded">{c.quantity}</span>
          <button
            onClick={() => IncreseQntHandler(index, c)}
            className="text-lg"
          >
            +
          </button>
        </p>
      </li>
    );
  });

  return <ul>{cartItems}</ul>;
};

export default Cart;
