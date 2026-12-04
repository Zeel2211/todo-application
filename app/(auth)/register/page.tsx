"use client";
import LabelledInput from "@/components/LabelledInput";
import { useState } from "react";
import axios from "axios";
export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submitHandler = async () => {
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      alert("All fields are empty");
      return;
    }
    if (password !== confirmPassword) {
      alert("different password");
      return;
    }

    const response = await axios.post(
      "http://localhost:3000/api/auth/register",
      {
        username: username,
        email: email,
        password: password,
      },
    );
    if (!response) {
      alert("failed to create user");
    } else {
      alert("user registed successfully");
    }
  };

  return (
    <div className="h-screen flex justify-center flex-col">
      <div className="flex justify-center">
        <div
          className="block w-full max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 "
        >
          <div>
            <div className="px-10 flex justify-center">
              <div className="text-3xl font-extrabold text-gray-800">
                Register
              </div>
            </div>
            <div className="pt-2">
              <LabelledInput
                value={username}
                label="Username"
                placeholder="Enter your username"
                onChange={setUsername}
              />
              <LabelledInput
                value={email}
                onChange={setEmail}
                label="Email Address"
                placeholder="Enter your email"
              />
              <LabelledInput
                label="Password"
                type={"password"}
                value={password}
                onChange={setpassword}
                placeholder="Choose Password"
              />
              <LabelledInput
                value={confirmPassword}
                onChange={setConfirmPassword}
                label="Confirm Password"
                type={"password"}
                placeholder="Re-Enter your Password"
              />
              <button
                onClick={submitHandler}
                type="button"
                className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
