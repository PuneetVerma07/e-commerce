import React from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncLoginUser } from "../store/actions/userActions";
const Login = () => {
  const { register, reset, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const LoginHandler = (user) => {
    dispatch(asyncLoginUser(user));
    navigate("/")
  };

  return (
    <form
      onSubmit={handleSubmit(LoginHandler)}
      className="flex flex-col w-1/2 items-start"
    >
      <input
        className="mb-3 p-2 text-4xl outline-0 border-b"
        {...register("email")}
        type="email"
        placeholder="john@doe.com"
      />
      <input
        className="mb-3 p-2 text-4xl outline-0 border-b"
        {...register("password")}
        type="password"
        placeholder="********"
      />
      <button className="mt-5 px-4 py-2 bg-blue-400 rounded">Login User</button>
      <p className="mt-5">
        Don't have an account ?{" "}
        <Link to={"/register"} className="text-blue-400">
          Register
        </Link>
      </p>
    </form>
  );
};

export default Login;
