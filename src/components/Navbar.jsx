import React, { useContext, useEffect } from "react";
import { useState } from "react";
import { Moon, Sun, PencilLine, LogOut, LayoutDashboard } from "lucide-react";
import { useNavigate } from "react-router";
import { Auth } from "../Context/AuthContext";

const Navbar = () => {
  let {
    dark,
    setDark,
    loginUsers,
    registeredUsers,
    setLoginUsers,
    drop,
    setDrop,
    type,
  } = useContext(Auth);

  let navigate = useNavigate();
  let designation = loginUsers?.role;

  useEffect(() => {
  localStorage.setItem(
    "dark",
    JSON.stringify(dark)
  );
}, [dark]);

  

  return (
    <div
      onClick={(e) => {
        (e.stopPropagation(), setDrop(false));
      }}
      className={`w-full h-16 font-['Geist'] fixed  backdrop-blur flex justify-between items-center px-66 ${dark?" border-b border-[rgb(47,47,47)] ":"border-b border-gray-300"}`}
    >
      <div className="flex justify-center items-center gap-2">
        <span className={`text-2xl ${dark?"text-[rgb(0,135,116)]":"text-[rgb(0,86,164)]"}`}>
          <PencilLine />
        </span>
        <h1 className="text-xl font-bold "> Inkwell</h1>
      </div>

      <div className="flex justify-center items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setDark((d) => !d);
          }}
          className={`${dark?"text-white":"text-black"}  transition cursor-pointer hover:text-white hover:bg-[rgb(0,124,106)] h-9 w-9 flex justify-center items-center rounded-md  `}
        >
          {dark ? <Sun size={19} /> : <Moon size={15} />}
        </button>

        {loginUsers || registeredUsers ? (
          <div
            onClick={(e) => {
              (e.stopPropagation(), setDrop(!drop));
            }}
            className="flex justify-center items-center gap-2 h-9 text-sm  text-black px-3  rounded-md hover:bg-[rgb(0,124,106)] hover:text-white transition-all duration-200 ease-in-out"
          >
            <button className={`h-8 text-sm  text-slate-200  w-8 ${dark?"bg-[rgb(0,135,116)]":"bg-[rgb(0,86,164)]"} rounded-full`}>
              {loginUsers?.name.charAt(0)}
            </button>
            <h1 className={`${dark?"text-white":""}`}>{loginUsers?.name}</h1>
          </div>
        ) : (
          <div className=" flex justify-center items-center gap-2 ">
            <button
              onClick={() => navigate("/")}
              className={`h-9 p-1 text-sm font-semibold ${dark?"text-white":"text-black"} w-21  rounded-md hover:bg-[rgb(0,124,106)] hover:text-white`}
            >
              Login
            </button>
            <button
              onClick={() => navigate("register")}
              className={`h-9 p-1 text-sm font-semibold text-slate-200  w-21 ${dark?"bg-[rgb(0,135,116)] hover:bg-[rgb(0,126,106)]":"bg-[rgb(0,86,164)]"} rounded-md`}
            >
              Sign Up
            </button>
          </div>
        )}
        {drop ? (
          <div className={` absolute top-14 right-60.5  w-55 border shadow-md rounded-md ${dark?"bg-black border-[rgb(85,85,85)] text-white":" bg-white border-gray-300 text-black"}`}>
            <div className={`text-sm flex flex-col justify-center items-start p-2 border-b ${dark?"border-[rgb(85,85,85)]":"border-gray-300"}`}>
              <h1 className="font-semibold">{loginUsers?.name}</h1>
              <p className={`text-[13px] ${dark?"text-[rgb(143,143,143)]":"text-[rgb(85,85,85)]"} `}>
                {loginUsers?.email}
              </p>
              <p className={`text-[13px] ${dark?"text-[rgb(143,143,143)]":"text-[rgb(85,85,85)]"} `}>
                {loginUsers?.role}
              </p>
            </div>

            {designation === "author" ? (
              <button
                onClick={() => navigate("/dashboard")}
                className={`h-8 w-full rounded cursor-pointer px-2 group hover:bg-[rgb(0,135,116)] flex justify-start items-center gap-3 border-b ${dark?"border-[rgb(85,85,85)]":"border-gray-300"} text-sm`}
              >
                <LayoutDashboard size={18} color={`${dark?"rgb(143,143,143)":"rgb(85,85,85)"}`} />
                <h1 className={`${dark?"text-white":"text-[rgb(85,85,85)]"} group-hover:text-white`}>
                  Dashboard
                </h1>
              </button>
            ) : null}
            <div className="flex justify-center items-center p-1">
              <button
                onClick={() => {
                  (localStorage.removeItem("log-User"), setLoginUsers(null));
                  navigate("/");
                  setDrop(false);
                }}
                className="h-8 w-full rounded cursor-pointer px-2 hover:bg-[rgb(0,135,116)] flex justify-start items-center gap-3 text-sm"
              >
                <LogOut size={18} color={`${dark?"rgb(143,143,143)":"rgb(85,85,85)"}`} />
                <h1 className="text-red-700">Logout</h1>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Navbar;
