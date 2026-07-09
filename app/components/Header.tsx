"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";


export default function Header() {

  const [open, setOpen] = useState(false);

  const router = useRouter();

  const pathname = usePathname();


  return (

    <>


      {/* Top White Header */}
      <div className="h-20 bg-white flex items-center justify-between px-8">


        <button
          onClick={() => setOpen(true)}
          className="text-3xl"
        >
          ☰
        </button>


        <div className="font-bold text-blue-900 text-xl">
          BookMyDoctor
        </div>


      </div>




      {/* Popup Menu */}

      {
        open && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


            <div className="bg-white w-[260px] h-[330px] p-8 text-center shadow-lg">


              <button
                onClick={() => setOpen(false)}
                className="text-5xl mb-8"
              >
                ×
              </button>



              <div className="space-y-8 text-xl text-blue-900">


                <div>
                  ABC Hospital
                </div>


                <div>
                  My Appointment
                </div>


                <div
                  className="cursor-pointer"
                  onClick={() => router.push("/dashboard")}
                >
                  Admin
                </div>


              </div>


            </div>


          </div>

        )
      }






      {/* Login Page Blue Bar */}
      {
        pathname === "/" && (

          <div className="bg-blue-900 text-white px-12 py-5">

            <h1 className="text-2xl font-bold">
              Admin Dashboard
            </h1>

          </div>

        )
      }






      {/* Dashboard Blue Bar */}
      {
        pathname !== "/" && (

          <div className="bg-blue-900 text-white px-12 py-5 flex justify-between">


            <h1 className="text-2xl font-bold">
              Admin Dashboard
            </h1>



            <div className="flex gap-10 text-xl font-bold">


              <span>
                Admin
              </span>


              <button
                onClick={() => router.push("/")}
              >
                Logout
              </button>


            </div>


          </div>

        )
      }



    </>

  );

}