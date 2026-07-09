export default function DashboardTable(){

return(

<div className="mt-12">


<h2 className="text-2xl font-bold text-blue-900 mb-8">
Today's Doctor Availability
</h2>


<table className="border-collapse border border-black w-[620px]">


<thead>

<tr>

<th className="border p-3 text-left">
Doctor
</th>

<th className="border p-3 text-left">
Specialist
</th>

<th className="border p-3 text-left">
Status
</th>

</tr>

</thead>


<tbody>


<tr>

<td className="border p-3">
-
</td>

<td className="border p-3">
-
</td>

<td className="border p-3 text-blue-900">
Available
</td>


</tr>


</tbody>


</table>


</div>


)

}