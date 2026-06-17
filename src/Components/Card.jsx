import React from 'react'

const Card = (props) => {
  return (
     <div className="card">
      <h4>{props.company}</h4>
      <h2>{props.position}</h2>

      <div className="tags">
        <span>{props.type}</span>
        <span>{props.level}</span>
      </div>

      <div className="bottom">
        <h3>{props.salary}</h3>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card