import React from 'react'


export default function Dashboard(){
return (
<div className="max-w-6xl mx-auto px-4 py-12">
<h2 className="text-2xl font-bold">Dashboard</h2>
<p className="text-gray-600 mt-2">Welcome back — this is a simple user dashboard area.</p>


<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
<div className="bg-white p-4 rounded shadow">My Courses<br/><strong>2</strong></div>
<div className="bg-white p-4 rounded shadow">Progress<br/><strong>45%</strong></div>
<div className="bg-white p-4 rounded shadow">Messages<br/><strong>1</strong></div>
</div>
</div>
)
}