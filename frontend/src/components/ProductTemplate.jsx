import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from "react-router-dom";
import { asyncUpdateUser } from '../store/actions/userActions';

const ProductTemplate = ({ product }) => {

    const dispatch = useDispatch();
    const users = useSelector((state) => state.userReducer.users);
    
    const AddtoCartHandler = (product) => {
        const copyuser = { ...users, cart: [...users.cart] };
        const x = copyuser.cart.findIndex((c) => c?.product?.id == product.id);
    
        if (x == -1) {
          copyuser.cart.push({ product, quantity: 1 });
        } else {
          copyuser.cart[x] = {
            product,
            quantity: copyuser.cart[x].quantity + 1,
          };
        }
    
        dispatch(asyncUpdateUser(copyuser.id, copyuser));
        console.log(copyuser);
      };

  return (
    <div className="w-[31%] p-2 mr-3 mb-3 border shadow" key={product.id}>
            <img className="w-full h-[50%] object-cover" src={product.image} />
            <h1>{product.title}</h1>
            <small>{product.description.slice(0, 60)}...</small>
            <div className="mt-3 p-3 flex justify-between items-center">
              <p>{product.price}</p>
              <button
                onClick={() => AddtoCartHandler(product)}
                className="px-4 py-2 bg-amber-500 rounded"
              >
                Add to cart
              </button>
            </div>
            <Link to={`/products/${product.id}`}>More info</Link>
          </div>
  )
}

export default ProductTemplate