import LoginForm from "@/components/Login/Form";
import Welcome from "@/components/Login/Welcom";
import React from "react";

const LoginPage = () => {
  return (
    <div className="bg-white">
      <div className="flex flex-col md:flex-row">
        <div className="w-full h-screen lg:block hidden bg-[#1677FF]">
          <Welcome />
        </div>
        <div className="w-full">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
