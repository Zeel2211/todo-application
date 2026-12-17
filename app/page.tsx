import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold">TodoApp</h1>
      <p className="mt-3 max-w-md text-gray-500">
        A full-stack task manager built with Next.js, TypeScript, Prisma and PostgreSQL.
      </p>

      <div className="mt-8 flex gap-3">
        <Link
          href="/signin"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-gray-300 px-5 py-2.5 hover:bg-gray-500/10"
        >
          Create account
        </Link>
      </div>

      <a
        href="https://github.com/Zeel2211/todo-application"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-sm text-gray-500 underline"
      >
        View source on GitHub
      </a>
    </main>
  );
}