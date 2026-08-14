"use client";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import React from "react";
function Logout() {
  async function logOutHandler() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          redirect('/signin')
        },
      },
    });
  }
  return <button onClick={logOutHandler}>Log out</button>;
}

export default Logout;
