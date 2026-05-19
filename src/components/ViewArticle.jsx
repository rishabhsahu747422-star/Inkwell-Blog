import React, { useContext } from "react";
import { ArrowLeft, CalendarDays, Clock3, User } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { Post } from "../Context/PostContext";
import { Auth } from "../Context/AuthContext";

const ViewArticle = () => {
  const navigate = useNavigate();

  const { id } = useParams();
  const { post, dummyPosts } = useContext(Post);

  let {dark} =useContext(Auth)

const allPosts = [...dummyPosts, ...post];

const blog = allPosts.find(
  (p) => p.id === Number(id)
);

  if (!blog) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-bold">
        
        Article Not Found
      </div>
    );
  }

  return (
    <div className={`min-h-screen  ${dark?"bg-black":"bg-[rgb(248,248,248)] "} font-["Geist"] pt-28 pb-20 px-6`}>
      <div className="max-w-4xl w-[750px] mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/home")}
          className={`cursor-pointer flex items-center gap-2 text-sm ${dark?"text-[rgb(143,143,143)] hover:text-white":"text-[rgb(85,85,85)] hover:text-black"} transition-all mb-10`}
        >
          <ArrowLeft size={17} />
          Back to Articles
        </button>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {blog.tags.split(",").map((tag, index) => (
            <span
              key={index}
              className={`px-3 py-1 ${dark?"bg-[rgb(23,27,31)]":"bg-gray-200 "}rounded-full text-xs font-medium`}
            >
              {tag.trim()}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className={`text-4xl font-bold leading-tight ${dark?"text-white":" text-black"} mb-6`}>
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-6 text-sm text-[rgb(85,85,85)] mb-10">
          <div className="flex items-center gap-2">
            <User className={`${dark?"text-[rgb(143,143,143)] ":"text-[rgb(85,85,85)] "}`} size={16} />
            <p className={`${dark?"text-[rgb(143,143,143)]":"text-[rgb(85,85,85)] "}`}>{blog.author}</p>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays className={`${dark?"text-[rgb(143,143,143)] ":"text-[rgb(85,85,85)] "}`} size={16} />
            <p className={`${dark?"text-[rgb(143,143,143)] ":"text-[rgb(85,85,85)]"}`}>{blog.createdAt}</p>
          </div>

          <div className="flex items-center gap-2">
            <Clock3 className={`${dark?"text-[rgb(143,143,143)] ":"text-[rgb(85,85,85)] "}`} size={16} />
            <p className={`${dark?"text-[rgb(143,143,143)] ":"text-[rgb(85,85,85)] "}`}>1 min read</p>
          </div>
        </div>

        {/* Content*/}
        <p className={`text-md leading-10 ${dark?"text-white":" text-black"} mb-14`}>
          {blog.content}
        </p>

        
      </div>
    </div>
  );
};

export default ViewArticle;