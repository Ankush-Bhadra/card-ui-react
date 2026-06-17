import React from 'react'
import Card from './components/card'

const App = () => {
  const jobs = [
  {
    company: "Amazon",
    position: "Senior UI/UX Designer",
    type: "Part-Time",
    level: "Senior Level",
    salary: "$120/hr"
  },
  {
    company: "Google",
    position: "Graphic Designer",
    type: "Part-Time",
    level: "Flexible Schedule",
    salary: "$150-220k"
  },
  {
    company: "Dribbble",
    position: "Senior Motion Designer",
    type: "Contract",
    level: "Remote",
    salary: "$85/hr"
  },
  {
    company: "Figma",
    position: "UX Designer",
    type: "Full-Time",
    level: "In Office",
    salary: "$200-250k"
  },
  {
    company: "Airbnb",
    position: "Junior UI/UX Designer",
    type: "Contract",
    level: "Remote",
    salary: "$100/hr"
  },
  {
    company: "Apple",
    position: "Graphic Designer",
    type: "Full-Time",
    level: "Flexible Schedule",
    salary: "$85-120k"
  },
  {
    company: "Netflix",
    position: "Product Designer",
    type: "Full-Time",
    level: "Remote",
    salary: "$180-240k"
  },
  {
    company: "Spotify",
    position: "Visual Designer",
    type: "Part-Time",
    level: "Hybrid",
    salary: "$90/hr"
  },
  {
    company: "Adobe",
    position: "Creative Designer",
    type: "Contract",
    level: "Remote",
    salary: "$130/hr"
  },
  {
    company: "Microsoft",
    position: "UI Designer",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$170-230k"
  }
];
  return (
    
   <div className="parent">
  {jobs.map((job, index) => (
    <Card
      key={index}
      company={job.company}
      position={job.position}
      type={job.type}
      level={job.level}
      salary={job.salary}
    />
  ))}
</div>
  )
}

export default App