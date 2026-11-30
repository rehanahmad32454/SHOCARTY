import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./reducer/store.js";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "react-hot-toast";
import AppProvider from "./providers/AppProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppProvider>
          <App />
          <Toaster
            toastOptions={{
              duration: 1500,
            }}
          />
        </AppProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
