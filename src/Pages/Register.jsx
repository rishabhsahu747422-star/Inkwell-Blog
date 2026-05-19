import { PencilLine } from "lucide-react";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router";

import { useForm } from "react-hook-form";
import { Auth } from "../Context/AuthContext";

const Register = () => {
  let {
    setDrop,
    registerUsers,
    loginUsers,
    setLoginUsers,
    setRegisterUsers,
    type,
    setType,
    dark,
  } = useContext(Auth);
  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    watch,
    setError,
    reset,
    formState: { errors },
  } = useForm();

  let setData = (e) => {
    const data = { ...e, role: type };

    const userExists = registerUsers.find((user) => user.email === data.email);
    if (userExists) {
      setError("email", {
        type: "manual",
        message: "Email already Exists",
      });
      return;
    }

    const updatedUser = [...registerUsers, data];

    localStorage.setItem("reg-users", JSON.stringify(updatedUser));
    setRegisterUsers(updatedUser);

    setLoginUsers(data);
    localStorage.setItem("log-User", JSON.stringify(data));

    reset();
    navigate("/home");
  };

  return (
    <div
      onClick={() => setDrop(false)}
      className='flex justify-center items-center pt-30 pb-12 font-["Geist"]'
    >
      <div
        className={` p-5 w-110  border ${dark ? "bg-black border-[rgb(85,85,85)]" : " border-gray-300 bg-white"} shadow-md rounded-2xl  flex flex-col  items-center gap-5`}
      >
        <div className={`flex justify-center items-center h-13 w-13 rounded-full ${dark?"bg-[rgb(0,135,116)]":"bg-[rgb(0,86,164)]"}`}>
          <span className="text-2xl text-white ">
            <PencilLine />
          </span>
        </div>
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-2xl font-semibold ">Create an Account</h1>
          <p className={`text-sm ${dark ? "text-[rgb(143,143,143)]" : " text-[rgb(85,85,85)]"}`}
          >
            Join Inkwell to start reading or writing
          </p>
        </div>

        <form
          onSubmit={handleSubmit(setData)}
          className="w-full flex flex-col justify-start gap-7"
          action=""
        >
          <div className="w-full flex flex-col justify-start gap-7">
            <div className="flex flex-col gap-2 ">
              <label className="text-sm font-semibold" htmlFor="name">
                Name
              </label>
              <input
                {...register("name")}
                required
                className={`h-10 w-full border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="text"
                id="name"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
                {...register("email")}
                required
                className={`h-10 w-full border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="email"
                id="email"
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <input
                {...register("password", {
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                required
                className={`h-10 w-full border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="password"
                id="password"
                placeholder="Create a password"
              />
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="text-sm font-semibold" htmlFor="con-password">
                Confirm Password
              </label>
              <input
                {...register("conpassword", {
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                required
                className={`h-10 w-full border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="password"
                id="con-password"
                placeholder="Confirm password"
              />
            </div>
          </div>

          <div className="w-full flex flex-col justify-start">
            <h1 className="mb-3 text-sm font-semibold">Account Type</h1>

            <div className="w-full flex justify-between">
              {/* Reader */}
              <div
                onClick={() => setType("user")}
                className={`w-[48%] cursor-pointer flex flex-col justify-center items-center border rounded-xl p-4 transition-all duration-300
          ${
            type === "user"
              ? dark
                ? "border-2 border-[rgb(0,135,116)] bg-[rgb(9,27,27)]"
                : "border-2 border-[rgb(0,86,164)] bg-[rgb(230,239,246)]"
              : dark
                ? "border-[rgb(85,85,85)] bg-black"
                : "border-gray-300 bg-white"
          }`}
              >
                <h3 className="font-semibold">Reader</h3>
                <p className="text-sm text-gray-500">Read articles</p>
              </div>

              {/* Author */}
              <div
                onClick={() => setType("author")}
                className={`cursor-pointer flex flex-col justify-center items-center border rounded-xl p-4 w-[48%] transition-all duration-300
          ${
            type === "author"
              ? dark
                ? "border-2 border-[rgb(0,135,116)] bg-[rgb(9,27,27)]"
                : "border-2 border-[rgb(0,86,164)] bg-[rgb(230,239,246)]"
              : dark
                ? "border-[rgb(85,85,85)] bg-black"
                : "border-gray-300 bg-white"
          }`}
              >
                <h3 className="font-semibold">Author</h3>
                <p className="text-sm text-gray-500">Write & publish</p>
              </div>
            </div>
            <p className="text-red-700 text-sm mt-8">
              {errors.conpassword?.message}
            </p>
            <p className="text-red-700 text-sm">{errors.password?.message}</p>
            <p className="text-red-700 text-sm">{errors.email?.message}</p>
            <button
              className={`mb-3 h-10 rounded-xl w-full ${dark ? "bg-[rgb(0,135,116)] hover:bg-[rgb(0,126,106)]" : "bg-[rgb(0,86,164)] hover:bg-[rgb(26,103,173)]"} text-sm text-white `}
            >
              Create Account{" "}
            </button>
            <p className="pl-[23%] text-sm text-[rgb(85,85,85)]">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/")}
                className={`${dark ? "text-[rgb(0,135,116)]" : "text-[rgb(0,86,164)]"} cursor-pointer hover:underline`}
              >
                Sign in
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
