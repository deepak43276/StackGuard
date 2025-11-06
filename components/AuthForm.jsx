'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext"; // import useAuth

export default function AuthForm() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth(); // get login from AuthContext

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (isSignIn) {
      // Validation for sign in
      if (!form.email || !form.password) {
        setError("All fields required");
        setLoading(false);
        return;
      }
      // Simulate sign-in
      setTimeout(() => {
        login(); // <- set authenticated!
        setLoading(false);
        router.push("/dashboard");
      }, 1000);
    } else {
      // Validation for sign up
      if (
        !form.firstName ||
        !form.lastName ||
        !form.email ||
        !form.password ||
        !form.confirmPassword
      ) {
        setError("All fields required");
        setLoading(false);
        return;
      }
      if (form.password.length < 6) {
        setError("Password min 6 chars");
        setLoading(false);
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
      // Simulate sign up
      setTimeout(() => {
        login(); // <- set authenticated!
        setLoading(false);
        router.push("/config");
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex w-full max-w-4xl rounded-lg shadow overflow-hidden">
        <div className="flex-1 bg-gray-300 rounded-l-lg p-8" />
        <div className="flex-1 flex flex-col items-center justify-center p-12">
          <div className="flex flex-col items-center w-full max-w-md">
            {/* Logo + wordmark */}
            <div className="flex flex-row items-center mb-4" style={{ width: 245, height: 46 }}>
              <img src="/logo.svg" alt="SG Logo" className="h-10 w-auto mr-2" style={{ width: 51, height: 46 }} />
              <span className="font-[Poppins] text-[32px] font-normal leading-[32px] text-black" style={{ height: 32, textAlign: "center" }}>
                Stackguard
              </span>
            </div>

            <h1 className="text-2xl font-bold mb-2 text-center">
              {isSignIn ? "Welcome back to Stackguard" : "Welcome to Stackguard"}
            </h1>
            <div className="text-center text-gray-600 mb-6">
              Secure your codebase with advanced secret scanning security best practices
            </div>
            <form className="flex flex-col space-y-4 w-full" onSubmit={handleSubmit}>
              {!isSignIn && (
                <div className="flex gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    className="bg-gray-200 px-4 py-3 rounded w-full"
                    value={form.firstName}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    className="bg-gray-200 px-4 py-3 rounded w-full"
                    value={form.lastName}
                    onChange={handleChange}
                  />
                </div>
              )}
              <input
                type="email"
                name="email"
                placeholder="Enter email ID"
                className="bg-gray-200 px-4 py-3 rounded"
                value={form.email}
                onChange={handleChange}
              />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                className="bg-gray-200 px-4 py-3 rounded"
                value={form.password}
                onChange={handleChange}
              />
              {!isSignIn && (
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  className="bg-gray-200 px-4 py-3 rounded"
                  value={form.confirmPassword}
                  onChange={handleChange}
                />
              )}
              {error && <div className="text-red-600">{error}</div>}
              <button
                type="submit"
                className={`rounded px-4 py-3 w-full mt-2 ${loading ? "bg-purple-300 cursor-not-allowed" : "bg-purple-800 text-white"}`}
                disabled={loading}
              >
                {loading
                  ? isSignIn
                    ? "Signing in..."
                    : "Creating account..."
                  : isSignIn
                    ? "Sign in"
                    : "Create account"}
              </button>
            </form>
            <div className="text-sm text-gray-500 mt-4 text-center">
              By continuing, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>
            </div>
            <div className="mt-2 text-sm text-gray-600 text-center">
              {isSignIn ? (
                <>
                  Don’t have an account?{" "}
                  <button
                    className="underline text-gray-900 font-medium"
                    onClick={() => setIsSignIn(false)}
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    className="underline text-gray-900 font-medium"
                    onClick={() => setIsSignIn(true)}
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
