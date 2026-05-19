import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthContextProvider } from "./Context/AuthContext.jsx";
import { PostContext } from "./Context/PostContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthContextProvider>
      <PostContext>
        <App />
      </PostContext>
    </AuthContextProvider>
  </BrowserRouter>,
);
