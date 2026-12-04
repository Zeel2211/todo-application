"use client";
import { useState } from "react";
import LabelledInput from "@/components/LabelledInput";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const submitHandler = async () => {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (result?.ok) {
      router.push("/home");
    } else {
      alert("Wrong Credentials");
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
                Sign In
              </div>
            </div>
            <div className="pt-2">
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
                placeholder="Enter your Password"
              />

              <button
                onClick={submitHandler}
                type="button"
                className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
