import React from 'react'
import Demo2 from './Demo2'

const Demo1 = (props) => {
  return (
    <div className='box'>
      <h3>Demo1 </h3>
     <Demo2 name={props.name} age={props.age}/>
    </div>
  )
}

export default Demo1