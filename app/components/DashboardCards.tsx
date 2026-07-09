export default function DashboardCards(){

const cards=[
["Available Doctors","00"],
["Next Arrival Doctors","00"],
["Doctor who left","00"],
["Total","00"]
];


return(

<div className="grid grid-cols-4 gap-16">


{
cards.map((card)=>(


<div
key={card[0]}
className="bg-sky-100 border border-blue-900 rounded-xl w-[250px] p-6 text-center"
>


<h3 className="text-xl">
{card[0]}
</h3>


<p className="text-3xl mt-8">
{card[1]}
</p>


</div>


))
}


</div>

)

}