import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { COURSES } from '../data'


export default function CourseDetail(){
let { id } = useParams()
const course = COURSES.find(c=> c.id === id) || { title: 'Not found', desc: '' }


return (
<div className="max-w-4xl mx-auto px-4 py-12">
<h2 className="text-2xl font-bold">{course.title}</h2>
<p className="text-gray-600 mt-2">{course.desc}</p>


<div className="mt-6 bg-white p-4 rounded shadow">
<h4 className="font-semibold">Course syllabus</h4>
<ul className="list-disc ml-6 mt-2 text-sm text-gray-600">
<li>Module 1 — Basics</li>
<li>Module 2 — Intermediate</li>
<li>Module 3 — Projects & Interview</li>
</ul>


<div className="mt-4 flex gap-3">
<button className="px-4 py-2 bg-orange-500 text-white rounded">Enroll</button>
<Link to="/courses" className="px-4 py-2 border rounded">Back</Link>
</div>
</div>
</div>
)
}