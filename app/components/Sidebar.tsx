"use client";

import { useState } from "react";

export default function Sidebar() {

  const [doctorOpen, setDoctorOpen] = useState(false);


  return (

    <aside className="w-[430px] border border-blue-900 bg-white min-h-screen">


      <nav className="pt-20 px-16 space-y-8 text-2xl font-bold">


        {/* Dashboard */}
        <div className="text-blue-900">
          Dashboard
        </div>



        {/* Doctors Dropdown */}
        <div>


          <div
            onClick={() => setDoctorOpen(!doctorOpen)}
            className="flex justify-between items-center cursor-pointer"
          >

            <span>
              Doctors
            </span>


            <span className="text-4xl">
              {doctorOpen ? "⌃" : "⌄"}
            </span>


          </div>



          {
            doctorOpen && (

              <div className="ml-2 mt-6 space-y-6 text-xl font-semibold">


                <div>
                  Doctor Dashboard
                </div>


                <div>
                  Assign Doctor
                </div>


                <div>
                  Add Doctor
                </div>


                <div>
                  Add Hospital
                </div>


                <div>
                  Add Category
                </div>


              </div>

            )
          }


        </div>




        <div>
          Availability
        </div>


        <div>
          Blog
        </div>


        <div>
          Report
        </div>


        <div>
          SMS
        </div>



      </nav>


    </aside>

  );

}