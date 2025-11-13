import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  asyncDeleteUser,
  asyncLogoutUser,
  asyncUpdateUser,
} from "../../store/actions/userActions";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { users } = useSelector((state) => state.userReducer);
  

  const { register, handleSubmit } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const UpdateUserHandler = (user) => {
    dispatch(asyncUpdateUser(users.id, user));
  };

  const DeleteHandler = () => {
    dispatch(asyncDeleteUser(users.id));
    navigate("/login");
  };

  const LogoutUserHandler = () => {
    dispatch(asyncLogoutUser());
    navigate("/login");
  };

  return (
    <div>
      <h1 className="font-thin text-5xl text-blue-700">{ users.username}</h1>
      <h2 className="font-thin text-2xl text-blue-600">{ users.email}</h2>
      <hr className="my-10" />
      <form
        onSubmit={handleSubmit(UpdateUserHandler)}
        className="flex flex-col items-start"
      >
        <input
          className="mb-3 outline-0 border-b p-2 text-2xl"
          {...register("username")}
          type="text"
          placeholder="username"
        />
        <input
          className="mb-3 outline-0 border-b p-2 text-2xl"
          {...register("email")}
          type="email"
          placeholder="john@doe.com"
        />
        <input
          className="mb-3 outline-0 border-b p-2 text-2xl"
          {...register("password")}
          type="password"
          placeholder="*********"
        />
        <button className="mt-5 px-4 py-2 bg-blue-400 rounded">
          Update User
        </button>
        <button
          type="button"
          onClick={DeleteHandler}
          className="mt-5 px-4 py-2 bg-red-500 rounded"
        >
          Delete User
        </button>
        <button
          onClick={LogoutUserHandler}
          className="mt-5 px-4 py-2 bg-red-600 rounded"
        >
          Logout User
        </button>
      </form>
    </div>
  );
};

export default UserProfile;
