import "./App.scss";
import { RouterProvider } from "react-router-dom";
import { router } from "./ROUTERS/router";
import { BasketProvider } from "./context/basketContext";
import { WishlistProvider } from "./context/wishlistContext";
import { ThemeProvider } from "./context/themeContext";
const App = () => {
  return (
    <div>
      <ThemeProvider>
        <WishlistProvider>
          <BasketProvider>
            <RouterProvider router={router}></RouterProvider>
          </BasketProvider>
        </WishlistProvider>
      </ThemeProvider>
    </div>
  );
};

export default App;
