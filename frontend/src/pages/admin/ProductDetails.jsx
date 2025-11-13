import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  asyncDeleteProduct,
  asyncUpdateProduct,
} from "../../store/actions/productActions";

const ProductDetails = () => {
  const { id } = useParams();
  const {
    productReducer: { products },
    userReducer: { users },
  } = useSelector((state) => state);
  const product = products?.find((product) => product.id == id);
  console.log(product, users);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      category: product?.category,
      description: product?.description,
    },
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const UpdateProductHandler = (product) => {
    dispatch(asyncUpdateProduct(id, product));
  };

  const DeleteHandler = () => {
    dispatch(asyncDeleteProduct(id));
    navigate("/products");
  };

  return product ? (
    <>
      <div className="w-full flex p-2">
        <img className="w-1/2 h-1/2 object-cover" src={product.image} alt="" />
        <div className="px-3 w-1/2 h-1/2">
          <h1 className="mb-2 font-thin text-5xl">{product.title}</h1>
          <h2 className="mb-5 text-2xl text-green-400">${product.price}</h2>
          <p className="mb-5">{product.description}</p>
          <button className="px-4 py-2 bg-blue-400 rounded">Add to Cart</button>
        </div>
      </div>
      <hr />
      {users && users?.isAdmin && (
        <form
          onSubmit={handleSubmit(UpdateProductHandler)}
          className="m-5 p-4 flex flex-col w-1/2 justify-start items-start"
        >
          <input
            className="mb-3 outline-0 border-b p-2 text-2xl"
            {...register("title")}
            type="text"
            placeholder="title"
          />
          <input
            className="mb-3 outline-0 border-b p-2 text-2xl"
            {...register("price")}
            type="number"
            placeholder="price"
          />
          <textarea
            className="mb-3 outline-0 border-b p-2 text-2xl"
            {...register("description")}
            placeholder="update description"
          ></textarea>
          <input
            className="mb-3 outline-0 border-b p-2 text-2xl"
            {...register("category")}
            type="text"
            placeholder="category"
          />
          <input
            className="mb-3 outline-0 border-b p-2 text-2xl"
            {...register("image")}
            type="url"
            placeholder="update image"
          />
          <button className="px-4 py-2 bg-blue-400 rounded">
            Update Product
          </button>
          <button
            id="btn"
            onClick={DeleteHandler}
            className="px-4 py-2 bg-red-400 rounded"
          >
            Delete Product
          </button>
        </form>
      )}
    </>
  ) : (
    "Loding..."
  );
};

export default ProductDetails;
