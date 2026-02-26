import React from 'react'
import Demo1 from './Demo1';

const Demo = (props) => {
 const nam="Ram";
 const age=22;

  return (
    <div className='box'>
      <h2> demo </h2>
    <Demo1 name={nam} age={age}/>
    </div>
  )
}

export default Demo
