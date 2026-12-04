import { getServerSession } from "next-auth";
import { NEXT_AUTH } from "@/app/lib/nextAuth";
import SignInComponent from "@/components/SignInPage";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import SignInPage from "@/components/SignInPage";

async function AuthenticatedRedirect() {
  const session = await getServerSession(NEXT_AUTH);
  if (session) {
    redirect("/home");
  }
  return <SignInPage />;
}

export default function SignIn() {
  return (
    <Suspense fallback={<div>Loading Signin...</div>}>
      <AuthenticatedRedirect />
    </Suspense>
  );
}
