import "next-auth";
import { Level, Role } from "./types";

declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    username: string;
    role: Role;
    currentLevel: Level;
    accessToken: string;
    createdAt: Date,
    updatedAt: Date
  }

  interface Session {
    user: {
      id: string;
      name: string;
      username: string;
      email: string;
      role: Role;
      currentLevel: Level;
      createdAt: Date,
      updatedAt: Date
    };
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string;
    email: string;
    username: string;
    role: Role;
    currentLevel: Level;
    createdAt: Date,
    updatedAt: Date
    accessToken: string;
  }
}