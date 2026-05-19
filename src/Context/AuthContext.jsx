import { createContext, useState } from "react";

export let Auth =createContext()

export let AuthContextProvider= ({children})=>{
    let [drop, setDrop] = useState(false);
  const [type, setType] = useState("user");
  const [dark, setDark] = useState(JSON.parse(localStorage.getItem("dark")) || false);

    let [registerUsers,setRegisterUsers] =useState(JSON.parse(localStorage.getItem("reg-users"))||[])
    let [loginUsers,setLoginUsers] =useState(JSON.parse(localStorage.getItem("log-User"))||null)
    
    
    return <Auth.Provider value={{dark, setDark,drop, setDrop,registerUsers,setRegisterUsers,loginUsers,setLoginUsers,type, setType}}>
        {children}
    </Auth.Provider>
}