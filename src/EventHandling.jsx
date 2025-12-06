import React from 'react'

const EventHandling = () => {
    const handelClick = (e) => {
        console.log("helllo")
        console.log(e.target.textContent)

    }

    const handelMouseEnter = () => {
        console.log("enter")

    }
    const handelMouseLeaving = () => {
        console.log("leaving")

    }
    return (
        <div>
            <button onClick={handelClick}>Click Me</button>
            <button onClick={() => { alert('alert') }}>Alert me</button>
            <button onMouseLeave={handelMouseLeaving}>leave</button>
            <button onMouseEnter={handelMouseEnter}>Enter</button>
        </div>
    )
}

export default EventHandling