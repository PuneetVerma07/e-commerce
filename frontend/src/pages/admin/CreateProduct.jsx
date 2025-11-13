import { nanoid } from "nanoid";
import React, { use } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncCreateProduct } from "../../store/actions/productActions";

const CreateProduct = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const CreateProductHandler = (product) => {
    product.id = nanoid(10);
    console.log(product)
    dispatch(asyncCreateProduct(product))
    navigate("/products")
  } 
  
  return (
    <form onSubmit={handleSubmit(CreateProductHandler)} className="flex flex-col w-1/2 items-start">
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
        placeholder="00.00"
      />
      <textarea
        className="mb-3 outline-0 border-b p-2 text-2xl"
        {...register("description")}
        placeholder="enter description here"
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
        placeholder="image url"
      />
      <button className="mt-5 px-4 py-2 bg-blue-400 rounded">Create Product</button>
    </form>
  );
};

export default CreateProduct;
