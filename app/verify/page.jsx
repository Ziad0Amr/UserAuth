"use client";
import { VerifyCode } from "@/lib/UserAuth";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Verify = () => {
    const { loading } = useSelector((state) => state.UserRTK);
  const Dispatch = useDispatch();
  const router = useRouter();
  const [code, setCode] = useState("");

  //to send data inside api
  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await Dispatch(VerifyCode(code));
    if (VerifyCode.fulfilled.match(resultAction)) {
      toast.success("verification successful!");
      router.push("/home");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Verify Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Code */}
          <input
            type="text"
            name="code"
            placeholder="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />

          {/* Submit */}
          <button
          disabled={loading}
            type="submit"
            className="w-full mt-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition duration-200"
          >
             {loading ? "Loading..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Verify;
