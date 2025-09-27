import React from "react";
import { Alert, Spin, Menu } from "antd";

type Props = {
  children: React.ReactNode;
  pageTitle?: string;
  loading?: boolean;
  error?: string;
};

const Error = ({ message }: { message: string }) => (
  <div className="flex justify-center items-center h-80 w-full">
    <Alert message={message} type="error" showIcon />
  </div>
);

const Loading = () => (
  <div className="flex justify-center items-center h-80 w-full">
    <Spin size="large" />
  </div>
);

const Header = () => (
  <header className="bg-gray-100 p-6 sticky top-0 z-50">
    {/* <div className="container mx-auto flex flex-col md:flex-row justify-between items-center"></div> */}
  </header>
);

const Footer = () => (
  <footer className="bg-gray-100 text-center p-4 mt-auto">
    © {new Date().getFullYear()}
  </footer>
);

export const Index = ({ children, pageTitle, loading, error }: Props) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1 overflow-y-auto p-2 md:px-4 bg-white">
        {loading ? <Loading /> : error ? <Error message={error} /> : children}
      </main>
      <Footer />
    </div>
  );
};
