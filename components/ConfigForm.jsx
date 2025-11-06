'use client'
import { useState } from "react";

export default function ConfigForm() {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (key.length < 100 || key.length > 1000) return setError("Key must be 100-1000 characters!");
    setError("");
    // process key verification here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex w-full max-w-4xl rounded-lg shadow overflow-hidden">
        <div className="flex-1 bg-gray-300 rounded-l-lg p-8" />
        <div className="flex-1 flex flex-col items-center justify-center p-12">
          <div className="flex flex-col items-center w-full max-w-md">
            <img src="/favicon.ico" className="h-10 mb-4" alt="Stackguard" />
            <h1 className="text-2xl font-bold mb-2 text-center">Verify your public key</h1>
            <div className="text-center text-gray-600 mb-6">
              To get started provide your public key for verification
            </div>
            <form className="flex flex-col space-y-4 w-full" onSubmit={handleSubmit}>
              <input type="text" name="key" placeholder="Enter your public key" className="bg-gray-200 px-4 py-3 rounded" value={key} onChange={e => setKey(e.target.value)} />
              {error && <div className="text-red-600">{error}</div>}
              <button type="submit" className="bg-purple-800 text-white rounded px-4 py-3 w-full mt-2">Verify</button>
            </form>
            <div className="mt-2 text-sm text-gray-600 text-center">
              Don’t have a public key? Contact your administrator
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
