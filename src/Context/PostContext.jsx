import { createContext, useState } from "react";

export let Post = createContext()

export let PostContext=({children})=>{
    let [post,setPost] =useState(JSON.parse(localStorage.getItem("posts"))||[])
  let [openId, setOpenId] = useState(null);
  const [editPost, setEditPost] = useState(null);
  const dummyPosts = [
  {
    id: 1,
    title: "Getting Started with React Hooks",

    excerpt:
      "Learn how React Hooks simplified state management and lifecycle handling in functional components.",

    content:
      "React Hooks were introduced in React 16.8 and completely changed how developers write React applications. Hooks like useState and useEffect allow functional components to manage state and side effects without class components.",

    tags: "React,Hooks,Frontend",

    status: "published",

    author: "John Deo",

    createdAt: "18 May 2026",
  },

  {
    id: 2,
    title: "Understanding REST APIs",

    excerpt:
      "A beginner-friendly guide to understanding how APIs work in modern web applications.",

    content:
      "REST APIs enable communication between frontend and backend systems using HTTP methods like GET, POST, PUT, and DELETE.",

    tags: "API,Backend,Web",

    status: "published",

    author: "Alex",

    createdAt: "16 May 2026",
  },
];
  

    return <Post.Provider value={{editPost, setEditPost,openId, setOpenId,post,setPost,dummyPosts}}>
        {children}
    </Post.Provider>
}