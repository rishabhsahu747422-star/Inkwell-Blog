  import { PencilLine } from "lucide-react";
  import React, { useContext } from "react";
  import { Auth } from "../Context/AuthContext";
  import { useNavigate } from "react-router";
  import { useForm } from "react-hook-form";

  const Login = () => {
    let {registerUsers,loginUsers,setLoginUsers,setDrop ,dark} =useContext(Auth)

    let {
        register,
        handleSubmit,
        watch,
        setError,
        reset,
        formState: { errors },
      } = useForm();

      console.log(registerUsers);
        
      let handleLog =(data)=>{
        let logUser= registerUsers.find(
          user =>user.email  === data.email&&
        user.password === data.password)

          if(!logUser){
            setError("email",{
              type:"manual",
              message:"Invalid email or password"
            })
            return
          }

        setLoginUsers(logUser)
        localStorage.setItem("log-User",JSON.stringify(logUser))
        reset()
        console.log("login success");
        
        console.log(logUser);
        console.log(loginUsers);
        console.log(logUser.name);
        console.log(logUser.email);
        console.log(logUser.role);

        
        navigate('/home')
      }

      let  navigate = useNavigate()
    
    return (
      <div onClick={() => setDrop(false)} className={`h-screen ${dark?"bg-black text-white":"bg-[rgb(248,248,248)]"} flex justify-center items-center pt-30 pb-12 font-["Geist"]`}>
        <div className={` p-5 w-110 border  shadow-md rounded-2xl ${dark?"bg-black border-[rgb(85,85,85)]":"bg-white border-gray-300"} flex flex-col  items-center gap-5`}>
          <div className={`flex justify-center items-center h-13 w-13 rounded-full ${dark?"bg-[rgb(0,135,116)] text-black":"bg-[rgb(0,86,164)] text-white"}`}>
            <span className="text-2xl  ">
              <PencilLine />
            </span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <h1 className="text-2xl font-semibold">Welcome Back</h1>
            <p className={`text-sm ${dark?"text-[rgb(143,143,143)]":" text-[rgb(85,85,85)]"}`}>
              Sign in to your account to continue
            </p>
          </div>

          <div className="w-full flex flex-col justify-start gap-8">
            <form onSubmit={handleSubmit(handleLog)} className="w-full flex flex-col justify-start gap-8" action="">
            <div className="flex flex-col gap-2 ">
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
              required
              {...register("email")}
                className={`h-10 w-full border ${dark?"border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]": "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="email"
                id="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col  ">
              <label className="mb-2 text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <input
              required
              {...register("password")}
                className={`h-10 w-full border ${dark?"border-[rgb(0,135,116)] focus:ring-[rgb(0,77,67)] focus:shadow-[rgb(0,135,116)]": "border-[rgb(0,86,164)] focus:ring-[rgb(126,169,208)] focus:shadow-[rgb(0,86,164)]"} shadow focus:outline-none focus:ring-2  transition-all duration-200 ease-in-out  rounded-xl px-4 text-sm`}
                type="password"
                id="password"
                placeholder="Create a password"
              />

              <p className="text-red-700 text-sm">{errors.email?.message}</p>
              <button  type="submit" className={`h-10 rounded-xl w-full ${dark?"bg-[rgb(0,135,116)] hover:bg-[rgb(0,135,116)]": "bg-[rgb(0,86,164)] hover:bg-[rgb(26,103,173)]"} text-white text-sm `}>
                Sign in{" "}
              </button>
            </div></form>
          </div>
          <p className="text-sm text-[rgb(85,85,85)]">
            Don't have an account?{" "}
            <span onClick={()=>navigate('register')} className={`${dark?"text-[rgb(0,135,116)]":"text-[rgb(0,86,164)]"} cursor-pointer hover:underline`}>Sign up</span>
          </p>
        </div>
      </div>
    );
  };

  export default Login;
