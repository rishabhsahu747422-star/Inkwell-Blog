import { Edit, Eye, EyeOff, MoreHorizontal, Trash2 } from "lucide-react";
import React, { useContext } from "react";
import { Post } from "../Context/PostContext";
import { useNavigate } from "react-router";
import { Auth } from "../Context/AuthContext";

const LonngArc = ({ elem, deletePost, unpublishPost, publishPost }) => {
  let { post, openId, setOpenId, setEditPost } = useContext(Post);

  let { dark } = useContext(Auth);
  const isOpen = openId === elem.id;
  let navigate = useNavigate();
  return (
    <div>
      <div
        className={`w-[1009px] max-w-8xl flex gap-2 justify-between items-center border rounded-2xl shadow-sm ${dark ? "bg-[rgb(10,14,17)] border-[rgb(85,85,85)] " : "bg-white  border-gray-300"} px-5 py-10`}
      >
        <div className="flex flex-col gap-2">
          <div className="flex gap-4">
            <h1 className="font-semibold">{elem.title}</h1>
            <button
              className={`h-5.5 px-2 rounded-md font-medium text-[12px]
    ${
      elem.status === "published"
        ? dark
          ? "bg-[rgb(0,135,116)] text-black"
          : "bg-[rgb(0,86,164)] text-white"
        : dark
          ? ""
          : "bg-gray-500"
    }
  `}
            >
              {elem.status === "published" ? "Published" : "Draft"}
            </button>
          </div>
          <p
            className={`font-medium ${dark ? "text-[rgb(143,143,143)]" : "text-[rgb(85,85,85)]"} text-sm`}
          >
            {elem.excerpt}
          </p>
          <p
            className={`font-medium ${dark ? "text-[rgb(143,143,143)]" : "text-[rgb(85,85,85)]"} text-sm`}
          >
            Last updated : {elem.updatedAt}
          </p>
        </div>
        <div className="relative">
          <div className="h-9  w-9 hover:bg-[rgb(0,135,116)] hover:text-white flex justify-center items-center rounded-md ">
            <MoreHorizontal
              onClick={(e) => {
                e.stopPropagation();
                setOpenId(isOpen ? null : elem.id);
              }}
              size={19}
            />
          </div>
          {isOpen && (
            <div
              className={`font-["Geist"] absolute text-sm text-[rgb(85,85,85)] top-10 right-0  rounded-md border ${dark?"border-[rgb(85,85,85)] bg-[rgb(10,14,07)] text-white": "border-gray-300 bg-white text-black"} px-1 py-1 transition-all duration-100 ease-in-out
                
                ${isOpen ? "opacity-100 visible " : "opacity-0 invisible "}
              `}
            >
              {elem.status === "published" && (
                <button
                  onClick={() => navigate(`/blog/${elem.id}`)}
                  className="w-full py-1 px-3 rounded hover:text-white hover:bg-[rgb(0,135,116)] flex justify-cneter items-center gap-3"
                >
                  <Eye size={17} />
                  <p >View</p>
                </button>
              )}

              <button
                onClick={() => {
                  setEditPost(elem);
                  navigate("/new");
                }}
                className="w-full py-1 px-3 rounded hover:text-white hover:bg-[rgb(0,135,116)] flex justify-cneter items-center gap-3"
              >
                <Edit size={17} />
                <p >Edit</p>
              </button>

              <button
                onClick={() => {
                  elem.status === "published"
                    ? unpublishPost(elem.id)
                    : publishPost(elem.id);
                }}
                className="w-full py-1 px-3 rounded hover:text-white hover:bg-[rgb(0,135,116)] flex justify-cneter items-center gap-3"
              >
                {elem.status === "published" ? (
                  <>
                    <EyeOff size={17} />
                    <p >Unpublish</p>
                  </>
                ) : (
                  <>
                    <Eye size={17} />
                    <p >Publish</p>
                  </>
                )}
              </button>

              <button
                onClick={() => deletePost(elem.title)}
                className="w-full py-1 px-3 rounded hover:text-white hover:bg-[rgb(0,135,116)] flex justify-cneter items-center gap-3"
              >
                <Trash2 size={17} />
                <p className="text-red-600">Delete</p>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LonngArc;
