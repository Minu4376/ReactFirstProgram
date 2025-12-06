import React from 'react'

const Task = () => {
    const taskList=['a','b','c']
    
  return (
    <div>
<ul>
    {taskList.map((task)=>(<li key={task}>{task}</li>))}
</ul>
<ul>
    {taskList.map((task,index)=>{
       const indexIsEven=index%2===0
       return(
        <li key={index} style={{color:indexIsEven?'blue':'green'}}>{task}</li>
       )
    })
    }
</ul>
    </div>
  )
}

export default Task