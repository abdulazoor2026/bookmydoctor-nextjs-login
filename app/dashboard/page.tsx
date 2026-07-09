"use client";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import DashboardTable from "../components/DashboardTable";
import Footer from "../components/Footer";


export default function Dashboard(){

return(

<div className="min-h-screen flex flex-col bg-white">


<Header />


<div className="flex flex-1">


<Sidebar />


<main className="flex-1 p-16">


<h2 className="text-3xl mb-10">
Summary Card
</h2>


<DashboardCards />


<DashboardTable />


</main>


</div>


<Footer />


</div>

)

}