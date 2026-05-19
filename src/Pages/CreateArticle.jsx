import { ArrowLeft, Save, Send } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Post } from "../Context/PostContext";
import { Auth } from "../Context/AuthContext";

const CreateArticle = () => {
  let { post, setPost, editPost, setEditPost } = useContext(Post);
  let { user,dark } = useContext(Auth);

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted },
  } = useForm({ mode: "onSubmit", defaultValues: editPost || {} });
  let navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("log-User"));
  const currentUserName = currentUser?.name;

  console.log(user);

  let handleFormSubmit = (data, status) => {
    if (editPost) {
      const updated = post.map((p) =>
        p.id === editPost.id
          ? {
              ...p,
              ...data,
              status,
              createdAt: p.createdAt,
              updatedAt: new Date().toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              }),
              author: currentUserName,
            }
          : p,
      );

      setPost(updated);

      localStorage.setItem("posts", JSON.stringify(updated));

      setEditPost(null);

      navigate("/dashboard");

      return;
    }

    const newPost = {
      id: Date.now(),
      status: status,
      author: currentUserName,
      createdAt: new Date().toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      updatedAt: new Date().toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      ...data,
    };

    let add = [...post, newPost];

    localStorage.setItem("posts", JSON.stringify(add));

    navigate("/dashboard");

    setPost(add);

    reset();
  };
  console.log(post);

  return (
    <div className={`min-h-screen ${dark?"bg-black":"bg-[rgb(248,248,248)]" } font-['Geist'] flex justify-center items-center pt-25 pb-8 `}>
      <div className=" ">
        {/* Back Button */}
        <div
          onClick={() => navigate("/dashboard")}
          className={`cursor-pointer flex items-center gap-2 text-sm ${dark?"text-[rgb(143,143,143)] hover:text-white":"text-[rgb(85,85,85)] hover:text-black"} transition-all mb-10`}
        >
          <ArrowLeft size={17} />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </div>

        {/* Main Card */}
        <div
          className={`mx-auto w-[862px] max-w-8xl  rounded-2xl p-8   border ${dark?"bg-[rgb(10,14,17)] border-[rgb(47,47,47)] text-white":" border-gray-200 bg-white text-black"}  shadow-sm py-5 px-6`}
        >
          {/* Heading */}
          <h1 className="text-md font-bold mb-7">Create New Article</h1>

          {/* Form */}
          <form className="flex flex-col gap-6">
            {/* Title */}
            <div className="flex flex-col gap-3">
              <label
                htmlFor="title"
                className="text-[13px] font-semibold "
              >
                Title
              </label>

              <input
                {...register("title", { required: "Title is required" })}
                type="text"
                id="title"
                placeholder="Enter a compelling title..."
                className={`h-9 rounded-md border px-3 text-sm ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-3 transition-all duration-200 ease-in-out`}
              />
            </div>

            {/* Excerpt */}
            <div className="flex flex-col gap-3">
              <label
                htmlFor="excerpt"
                className="text-[13px] font-semibold "
              >
                Excerpt
              </label>

              <textarea
                {...register("excerpt", { required: "Excerpt is required" })}
                id="excerpt"
                rows={2}
                placeholder="Write a brief summary of your article..."
                className={`min-h-15 rounded-md border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} p-3 text-sm  shadow focus:outline-none focus:ring-3 transition-all duration-200 ease-in-out `}
              />

          <p className={`text-[13px] ${dark ? "text-[rgb(143,143,143)]" : " text-[rgb(85,85,85)]"}`}>
                A short description that appears on the blog listing
              </p>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <label
                htmlFor="content"
                className="text-[13px] font-semibold "
              >
                Content
              </label>

              <textarea
                {...register("content", { required: "Content is required" })}
                id="content"
                rows={2}
                placeholder="Write your article content here... (Markdown supported)"
                className={`min-h-15 rounded-md border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} p-3 text-sm  shadow focus:outline-none font-mono focus:ring-3  transition-all duration-200 ease-in-out`}
              />

          <p className={`text-[12px] ${dark ? "text-[rgb(143,143,143)]" : " text-[rgb(85,85,85)]"}`}>
                Supports Markdown: ## for headers, **bold**, *italic*, code,
                etc.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="tags"
                className="text-[13px] font-semibold "
              >
                Tags
              </label>

              <input
                {...register("tags", { required: "Tags is required" })}
                id="tags"
                type="text"
                placeholder="Add tags (press Enter to add)"
                className={`h-9 rounded-md border ${dark ? "border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]" : "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} px-3 text-sm shadow focus:outline-none focus:ring-3 transition-all duration-200 ease-in-out`}
              />

          <p className={`text-[12px] ${dark ? "text-[rgb(143,143,143)]" : " text-[rgb(85,85,85)]"}`}>
                Add up to 5 tags to help readers find your article
              </p>
            </div>

            {/* <p className="text-red-600 text-sm">{errors.title?.message}</p>
            <p className="text-red-600 text-sm">{errors.excerpt?.message}</p>
            {errors.content && (<p className="text-red-600 text-sm">{errors.content.message}</p>)}
            {errors.tags && (<p className="text-red-600 text-sm">{errors.tags.message}</p>)} */}
            {isSubmitted && errors.title ? (
              <p className="text-red-600 text-sm">{errors.title.message}</p>
            ) : errors.excerpt ? (
              <p className="text-red-600 text-sm">{errors.excerpt.message}</p>
            ) : errors.content ? (
              <p className="text-red-600 text-sm">{errors.content.message}</p>
            ) : errors.tags ? (
              <p className="text-red-600 text-sm">{errors.tags.message}</p>
            ) : null}

            {/* Buttons */}
            <div className="mt-4 flex justify-end gap-3">
              {/* Draft */}
              <button
                onClick={handleSubmit((data) =>
                  handleFormSubmit(data, "draft"),
                )}
                type="button"
                className={`h-9 flex items-center gap-4 rounded-md border ${dark?"border-[rgb(47,47,47)] hover:text-black":" border-gray-300 hover:text-white"} px-3 text-sm  hover:bg-[rgb(0,135,116)]  transition-all`}
              >
                <Save size={15} />
                Save as Draft
              </button>

              {/* Publish */}
              <button
                onClick={handleSubmit((data) =>
                  handleFormSubmit(data, "published"),
                )}
                type="button"
                className={`h-9 flex items-center gap-4 rounded-md ${dark?"bg-[rgb(0,135,116)] hover:bg-[rgb(0,126,106)] text-black":"bg-[rgb(0,86,164)] text-white hover:bg-[rgb(26,103,173)] "} px-3  text-sm  transition-all`}
              >
                <Send size={15} />
                Publish
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateArticle;
