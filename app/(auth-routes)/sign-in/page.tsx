"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoginRequest } from "@/lib/api";
import { ApiError } from "@/app/api/api";
import { useAuthStore } from "@/stores/authStore";
import { login } from "@/lib/clientApi";

const SignIn = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    try {
      const formValues = Object.fromEntries(
        formData,
      ) as unknown as LoginRequest;
      const user = await login(formValues);
      if (user) {
        setUser(user);
        router.push("/profile");
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      setError(
        (error as ApiError).response?.data?.error ??
          (error as ApiError).message ??
          "Oops... some error",
      );
    }
  };
  return (
    <form action={handleSubmit}>
      <h1>Sign in</h1>
      <label>
        Email <input type="email" name="email" required />
      </label>
      <label>
        Password
        <input type="password" name="password" required />
      </label>
      <button type="submit">Log in</button> {error && <p>{error}</p>}
    </form>
  );
};

export default SignIn;
