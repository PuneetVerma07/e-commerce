import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Nav = () => {
  const user = useSelector((state) => state.userReducer.users);

  return (
    <nav className="mb-6 flex gap-x-5 justify-center items-center py-6">
      <NavLink to={"/"} className={(e) => (e.isActive ? "text-red-500" : "")}>
        Home
      </NavLink>

      {user ? (
        <>
          {user && user?.isAdmin && (
            <NavLink
              to={"/admin/create-product"}
              className={(e) => (e.isActive ? "text-red-500" : "")}
            >
              Create Product
            </NavLink>
          )}

          <NavLink
            to={"/admin/user-profile"}
            className={(e) => (e.isActive ? "text-red-500" : "")}
          >
            Settings
          </NavLink>
          <NavLink
            to={"/cart"}
            className={(e) => (e.isActive ? "text-red-500" : "")}
          >
            Cart
          </NavLink>
        </>
      ) : (
        <>
          <NavLink
            to={"/login"}
            className={(e) => (e.isActive ? "text-red-500" : "")}
          >
            Login
          </NavLink>
        </>
      )}
    </nav>
  );
};

export default Nav;
