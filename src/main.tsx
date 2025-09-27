import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "antd/dist/reset.css";
import "./index.css";
import { ConfigProvider } from "antd";
import Routes from "./routes";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ConfigProvider theme={{}}>
      <QueryClientProvider client={queryClient}>
        <App />
        <Routes />
      </QueryClientProvider>
    </ConfigProvider>
  </React.StrictMode>
);
