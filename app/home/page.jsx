"use client";
import { GetUser, logout } from "@/lib/UserAuth";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Dashboard = () => {
  const Dispatch = useDispatch();
  const userData = useSelector((state) => state.UserRTK.UserData);
  const router = useRouter();
  useEffect(() => {
    Dispatch(GetUser());
  }, []);

  const LogoutUser = async () => {
    const resultAction = await Dispatch(logout());
    if (logout.fulfilled.match(resultAction)) {
      toast.success("logout successful!");
      router.push("/login");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 font-bold text-xl border-b">Dashboard </div>
        <nav className="mt-4">
          <ul>
            <li className="p-4 hover:bg-gray-200 cursor-pointer">Home</li>
            <li className="p-4 hover:bg-gray-200 cursor-pointer">Profile</li>
            <li className="p-4 hover:bg-gray-200 cursor-pointer">Settings</li>
            <li
              className="p-4 hover:bg-gray-200 cursor-pointer"
              onClick={LogoutUser}
            >
              Logout
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">
          Welcome to your Dashboard{" "}
          <span className="text-green-400">{userData?.name}</span>
        </h1>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Users</h2>
            <p className="text-2xl font-bold">150</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Sales</h2>
            <p className="text-2xl font-bold">$12,340</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Tasks</h2>
            <p className="text-2xl font-bold">23</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
