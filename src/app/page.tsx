import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-[#EA7300]">
          QubeGrid Studio
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/admin/dashboard"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-[#1677FF] text-white px-4 py-2 font-medium hover:bg-[#1677FF]/90 transition-colors"
          >
            Login
          </Link>
        </div>
      </nav>
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to QubeGrid Studio
        </h1>
        <p className="mt-3 text-gray-500">
          Manage your studio workspace, dashboard, and account from one place.
        </p>
      </main>
    </div>
  );
};

export default Page;
