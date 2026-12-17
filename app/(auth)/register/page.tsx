"use client";
import LabelledInput from "@/components/LabelledInput";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const submitHandler = async () => {
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post("/api/auth/register", {
        username,
        email,
        password,
      });
      alert(response.data.message);
      router.push("/signin");
    } catch (err: unknown) {
      if (err && typeof err === "object" && "response" in err) {
        const axiosError = err as { response?: { data?: { message?: string }; status?: number } };
        setError(axiosError.response?.data?.message || "Registration failed");
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex justify-center flex-col">
      <div className="flex justify-center">
        <div className="block w-full max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100">
          <div>
            <div className="px-10 flex justify-center">
              <div className="text-3xl font-extrabold text-gray-800">
                Register
              </div>
            </div>
            <div className="pt-2">
              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">
                  {error}
                </div>
              )}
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
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="Choose Password"
              />
              <LabelledInput
                value={confirmPassword}
                onChange={setConfirmPassword}
                label="Confirm Password"
                type="password"
                placeholder="Re-Enter your Password"
              />
              <button
                onClick={submitHandler}
                type="button"
                disabled={isLoading}
                className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Registering..." : "Register"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}