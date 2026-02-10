import { UserType } from "@/public/lib/user-type";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default async function InterceptPage() {
  const res = await fetch(
    "https://api.escuelajs.co/api/v1/users?offset=0&limit=30",
  );
  const data: UserType[] = await res.json();

  return (
    <div className="container mx-auto py-10 px-4">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Team Directory
        </h1>
        <p className="text-gray-500 mt-2">Browse our community of users</p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {data.map((user) => (
          <Link
            key={user.id}
            href={`/itc/${user.id}`}
            className="group relative flex flex-col items-center transition-transform duration-300 hover:-translate-y-2"
          >
            <div className="relative w-full aspect-square overflow-hidden rounded-2xl bg-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-300">
              <img
                src={user.avatar}
                alt={user.name}
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="mt-3 text-center">
              <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                {user.name}
              </p>
              <p className="text-xs text-gray-400 capitalize">
                {user.role || "Member"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
