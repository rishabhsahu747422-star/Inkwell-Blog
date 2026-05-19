import {
  Delete,
  Edit,
  Eye,
  EyeOff,
  File,
  FileSliders,
  FileText,
  FileX2,
  MoreHorizontal,
  Plus,
  Trash2,
} from "lucide-react";
import React, { useContext, useState } from "react";
import { Auth } from "../Context/AuthContext";
import { useNavigate } from "react-router";
import LonngArc from "../components/LonngArc";
import { Post } from "../Context/PostContext";

const Dashboard = () => {
  let { setDrop, loginUsers,dark } = useContext(Auth);
  let { post, setPost, openId, setOpenId } = useContext(Post);
  let navigate = useNavigate();

  const deletePost = (title) => {
    const updated = post.filter((p) => p.title !== title);

    setPost(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

  const unpublishPost = (id) => {
    const updated = post.map((p) =>
      p.id === id ? { ...p, status: "draft" } : p,
    );

    setPost(updated);

    localStorage.setItem("posts", JSON.stringify(updated));
  };
  const publishPost = (id) => {
  const updated = post.map((p) =>
    p.id === id
      ? { ...p, status: "published" }
      : p
  );

  setPost(updated);

  localStorage.setItem(
    "posts",
    JSON.stringify(updated)
  );
};

  const published = post.filter((p) => p.status === "published").length;

  const drafts = post.filter((p) => p.status === "draft").length;

  return (
    <div
      onClick={() => {
        setDrop(false);
        setOpenId(false);
      }}
      className={`h-full ${dark?"bg-black":"bg-[rgb(248,248,248)] "}font-["Geist"] pt-28 pb-10 px-66 flex flex-col items-center gap-8`}
    >
      <div className=" w-full flex justify-between items-start">
        <div className="h-full flex flex-col justify-center items-start gap-1">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className={`${dark?"text-[rgb(143,143,143)]":"text-[rgb(85,85,85)]"}`}>
            Manage your articles, {loginUsers?.name}
          </p>
        </div>
        <div className="h-full flex justify-center items-center">
          <button
            onClick={() => navigate("/new")}
            className={` flex justify-center items-center h-8 px-3 ${dark?"bg-[rgb(0,135,116)] hover:bg-[rgb(0,126,106)] text-black":"bg-[rgb(0,86,164)] hover:bg-[rgb(25,102,172)] text-white"} cursor-pointer rounded-md  gap-2 text-sm`}
          >
            <Plus size={19} />
            <p>New Article</p>
          </button>
        </div>
      </div>

      <div className="w-full flex justify-center items-center gap-3">
        <div className={` w-[33%] gap-2 border ${dark?"bg-[rgb(10,14,17)] border-[rgb(85,85,85)] text-[rgb(143,143,143)]":" bg-white border-gray-300 text-[rgb(85,85,85)]"} shadow-sm rounded-2xl  flex flex-col justify-center items-start py-7 px-6`}>
          <h1 className=" text-sm">Total Articles</h1>
          <p className="text-3xl font-bold text-white">{post.length}</p>
        </div>
        <div className={` w-[33%] gap-2 border ${dark?"bg-[rgb(10,14,17)] border-[rgb(85,85,85)] text-[rgb(143,143,143)]":" bg-white border-gray-300 text-[rgb(85,85,85)]"} shadow-sm rounded-2xl  flex flex-col justify-center items-start py-7 px-6`}>
          <h1 className="text-[rgb(85,85,85)] ">Published</h1>
          <p className="text-[rgb(0,166,62)] text-3xl font-bold">{published}</p>
        </div>
        <div className={` w-[33%] gap-2 border ${dark?"bg-[rgb(10,14,17)] border-[rgb(85,85,85)] text-[rgb(143,143,143)]":" bg-white border-gray-300 text-[rgb(85,85,85)]"} shadow-sm rounded-2xl  flex flex-col justify-center items-start py-7 px-6`}>
          <h1 className="text-[rgb(85,85,85)] ">Drafts</h1>
          <p className="text-[rgb(85,85,85)] text-3xl font-bold">{drafts}</p>
        </div>
      </div>

      <div className="h-full w-full flex flex-col justify-center items-start gap-3">
        <h1 className="text-xl font-semibold">Your Articles </h1>

        {post.length === 0 ? (
          <div className={`w-[1009px] h-80 max-w-8xl flex flex-col gap-3 justify-center items-center border rounded-2xl shadow-sm ${dark?"bg-black border-[rgb(85,85,85)]" :"bg-white  border-gray-300"} px-5 py-10`}>
            <FileText size={45} color={`${dark?"rgb(143,143,143)":"rgb(85,85,85)"}`} />
            <div className="flex flex-col gap-2 justify-center items-center">
              <h1 className="font-medium text-[18px]">No articles yet</h1>
          <p className={`text-sm ${dark ? "text-[rgb(143,143,143)]" : " text-[rgb(85,85,85)]"}`}>
                Start writing your first article
              </p>
            </div>
            <button
              onClick={() => navigate("/new")}
              className={` flex justify-center items-center h-8 px-3 ${dark?"bg-[rgb(0,135,116)] hover:bg-[rgb(0,126,106)] text-black " :"bg-[rgb(0,86,164)] hover:bg-[rgb(25,102,172)] text-white "}cursor-pointer rounded-md  gap-2 text-sm`}
            >
              <Plus size={19} />
              <p>Create Article</p>
            </button>
          </div>
        ) : (
          post.map((elem) => (
            <LonngArc key={elem.id} deletePost={deletePost} publishPost={publishPost} unpublishPost={unpublishPost} elem={elem} />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
