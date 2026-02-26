import React from 'react'
import Demo3 from './Demo3'

const Demo2 = (props) => {
  return (
    <div className='box'>
      <h3>Demo2 </h3>
      <Demo3 name={props.name} age={props.age} />
    </div>
  )
}

export default Demo2