import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      email: string;
    };
  }

  interface User {
    username: string;
    email: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    username: string;
    email: string;
  }
}