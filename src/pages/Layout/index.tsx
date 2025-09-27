import React from "react";
import { Alert, Spin } from "antd";

type Props = {
  children: React.ReactNode;
  pageTitle?: string;
  pageTitleDescription?: string;
  loading?: boolean;
  error?: string;
};

const Error = ({ message }: { message: string }) => {
  return (
    <div className="flex justify-center items-center h-80 w-full">
      <Alert message={message} type="error" showIcon />
    </div>
  );
};

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-80 w-full">
      <Spin size="large" />
    </div>
  );
};

export const Index = ({ children, pageTitle, loading, error }: Props) => {
  console.log("%csrc/pages/Layout/index.tsx:29 lovers", "color: #007acc;");
  return (
    <div className="container mx-auto min-h-screen relative">
      {pageTitle ? (
        <div className="bg-white z-50 shadow-main text-secondary sticky top-0 left-0 right-0  p-5 text-center font-bold rounded-b-3xl text-2xl">
          {pageTitle}
        </div>
      ) : null}
      <div className="overflow-y-scroll mb-20">
        {loading ? <Loading /> : error ? <Error message={error} /> : children}
      </div>
    </div>
  );
};
