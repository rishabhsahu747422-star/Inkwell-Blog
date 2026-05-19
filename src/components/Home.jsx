import React, { useContext } from "react";
import Articles from "./Articles";
import { Auth } from "../Context/AuthContext";
import { Post } from "../Context/PostContext";

const Home = () => {
  let { setDrop,dark } = useContext(Auth);
  let { post, dummyPosts } = useContext(Post);

const publishedPosts = [
  ...dummyPosts,
  ...post.filter(
    (p) => p.status === "published"
  ),
].filter(
  (p) =>
    p &&
    p.title &&
    p.excerpt &&
    p.content
);
  return (
    <div
      onClick={() => setDrop(false)}
      className={`h-full ${dark?"bg-black":"bg-[rgb(248,248,248)]"} font-["Geist"] pt-30 pb-10 px-65 flex flex-col items-center gap-7`}
    >
      <h1 className="font-bold text-5xl">
        Welcome to <span className={`${dark?"text-[rgb(0,135,116)]":"text-[rgb(0,86,164)]"}`}>Inkwell</span>
      </h1>
      <div className="flex flex-col justify-center items-center text-[rgb(85,85,85)] text-xl">
        <p className={`${dark?"text-[rgb(143,143,143)]":""}`}>
          Discover thoughtful articles on technology, programming, and software
        </p >
        <p className={`${dark?"text-[rgb(143,143,143)]":""}`}>engineering from passionate writers.</p>
      </div>
      <div className="w-full flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Latest Articles</h2>
        <p className={`text-sm ${dark?"text-[rgb(143,143,143)]":""}`}>
          {publishedPosts.length} articles
        </p>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {publishedPosts.map((elem) => (
          <Articles key={elem.id} elem={elem} />
        ))}
      </div>
    </div>
  );
};

export default Home;
