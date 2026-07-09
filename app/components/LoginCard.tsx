"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginCard() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);


  function handleLogin(e: React.FormEvent) {

    e.preventDefault();


    // Demo login credentials
    const correctUsername = "admin";
    const correctPassword = "12345";


    if (
      username === correctUsername &&
      password === correctPassword
    ) {

      setSuccess(true);
      setMessage("✅ Login Successful!");


      // Go to dashboard after successful login
      setTimeout(() => {
        router.push("/dashboard");
      }, 800);


    } else {

      setSuccess(false);
      setMessage("❌ Invalid Username or Password");

    }

  }


  return (

    <div className="bg-sky-100 shadow-lg rounded-xl p-10 w-[580px]">


      <h1 className="text-center text-4xl font-bold mb-10">
        Sign in
      </h1>


      <form
        onSubmit={handleLogin}
        className="space-y-6"
      >


        <div>

          <label className="block mb-2 font-medium">
            Username
          </label>


          <input

            type="text"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

            className="w-full border border-black rounded-xl p-4"

            placeholder="Enter username"

            required

          />

        </div>




        <div>

          <label className="block mb-2 font-medium">
            Password
          </label>


          <input

            type="password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

            className="w-full border border-black rounded-xl p-4"

            placeholder="Enter password"

            required

          />

        </div>




        <button

          type="submit"

          className="w-full bg-blue-900 text-white rounded-full py-3 hover:bg-blue-800 transition"

        >

          Sign In

        </button>



      </form>




      {
        message && (

          <div
            className={`text-center mt-6 font-bold ${
              success
              ? "text-green-600"
              : "text-red-600"
            }`}
          >

            {message}

          </div>

        )
      }




      <p className="text-center mt-8">

        Solution By Titum (PVT) Ltd

      </p>



    </div>

  );

}