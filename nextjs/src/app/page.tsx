"use client";
import React, { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState<{ name: string; email: string }[]>([]);
  const [newUser, setNewUser] = useState<{ name?: string; email?: string }>();

  const getUsers = async () => {
    const res = await fetch("http://localhost:8080/users", {
      headers: { trace_id: "trace01" },
    });
    setUsers((await res.json()) ?? []);
  };
  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async () => {
    await fetch("http://localhost:8080/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        trace_id: "trace02",
      },
      body: JSON.stringify(newUser),
    });
    getUsers();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-5">
      <div className="w-full rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-800 flex flex-col justify-center items-center">
        <h1 className="mb-4 text-2xl font-bold text-gray-800 dark:text-gray-200">
          Users
        </h1>
        <div className="flex flex-col w-[250px] rounded-3xl bg-gray-600 gap-2 items-center p-2 opacity-90">
          <input
            className="bg-black p-2 rounded-2xl"
            onChange={(val) =>
              setNewUser((prev) => {
                return { ...(prev ?? {}), name: val.target.value };
              })
            }
          ></input>
          <input
            className="bg-black p-2 rounded-2xl"
            onChange={(val) =>
              setNewUser((prev) => {
                return { ...(prev ?? {}), email: val.target.value };
              })
            }
          ></input>
          <button className="bg-black p-2 rounded-2xl" onClick={handleSubmit}>
            Add user
          </button>
        </div>
        <ul>
          {users?.map((user) => (
            <li
              key={user.name}
              className="mb-2 rounded-md bg-gray-100 p-3 text-gray-700 dark:bg-zinc-700 dark:text-gray-300"
            >
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
