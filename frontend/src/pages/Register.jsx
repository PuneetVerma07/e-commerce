import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncRegisterUser } from "../store/actions/userActions";
import { nanoid } from "nanoid";

const Register = () => {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const RegisterHandler = (user) => {
    user.id = nanoid(10);
    user.idAdmin = false;
    user.cart = [];
    dispatch(asyncRegisterUser(user));
    navigate("/login")
  };

  return (
    <form
      className="flex flex-col w-1/2 items-start"
      onSubmit={handleSubmit(RegisterHandler)}
    >
      <input
        className="mb-3 p-2 outline-0 border-b text-4xl"
        {...register("username")}
        type="text"
        placeholder="john doe"
      />
      <input
        className="mb-3 p-2 outline-0 border-b text-4xl"
        {...register("email")}
        type="email"
        placeholder="john@doe.com"
      />
      <input
        className="mb-3 p-2 outline-0 border-b text-4xl"
        {...register("password")}
        type="password"
        placeholder="********"
      />
      <button className="mt-5 px-4 py-2 bg-blue-400 rounded">
        Register User
      </button>
      <p className="mt-5">
        Already have an account!{" "}
        <Link to={"/login"} className="text-blue-400">
          Login
        </Link>
      </p>
    </form>
  );
};

export default Register;
