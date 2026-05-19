import { Calendar, CalendarDays, CalendarX2, User } from "lucide-react";
import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { Auth } from "../Context/AuthContext";

const Articles = ({ elem }) => {
  const navigate = useNavigate();
  let { dark, setDark } = useContext(Auth);

  return (
    <div
      onClick={() => navigate(`/blog/${elem.id}`)}
      className={` group ${dark ? "hover:border-[rgb(0,135,116)] bg-black border-[rgb(85,85,85)]" : "hover:border-[rgb(0,86,164)] bg-white border-gray-300"} h-80 w-80 rounded-2xl border  shadow-sm p-6  flex flex-col  gap-2 `}
    >
      <div className="w-[80%] flex flex-wrap gap-1 text-sm">
        {elem.tags?.split(",").map((tag, index) => (
          <h1
            key={index}
            className={`flex justify-center items-center px-3 h-7 rounded-xl ${dark ? "bg-transparent" : "bg-[rgb(238,238,238)]"}`}
          >
            {tag.trim()}
          </h1>
        ))}
      </div>
      <div className="w-[70%]">
        <h1
          className={`text-xl font-bold ${dark ? "group-hover:text-[rgb(0,135,116)]" : "group-hover:text-[rgb(0,86,164)]"} `}
        >
          {elem.title}
        </h1>
      </div>

      <div className="w-full my-4">
        <p className={`${dark ? "text-[rgb(143,143,143)]" : ""}`}>
          {elem.excerpt}
        </p>
      </div>
      <div className="w-full flex justify-between items-center">
        <div
          className={`flex items-center gap-2 text-sm ${dark ? "text-[rgb(143,143,143)]" : ""}`}
        >
          <User size={17} />
          <h1>
            {typeof elem.author === "object" ? elem.author?.name : elem.author}
          </h1>
        </div>
        <div
          className={`flex items-center gap-2 text-sm ${dark ? "text-[rgb(143,143,143)]" : ""}`}
        >
          <CalendarDays size={17} />
          <h1>{elem.createdAt}</h1>
        </div>
      </div>
    </div>
  );
};

export default Articles;
