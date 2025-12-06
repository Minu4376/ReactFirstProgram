import React, { useState } from 'react'


const Counter1 = () => {
    const [counter, setCounter] = useState(0)
    const [isDisabled, setIsDisabled] = useState(false)

    const handelClick = () => {
        // setCounter(counter + 1);
        setCounter(counter => counter + 1)
        if (counter >= 9) {
            setIsDisabled(true)
        }

    }
    const handelDecrementClick = () => {
        setCounter(counter => counter - 1)

    }

    return (
        <div>
            <button disabled={isDisabled} onClick={handelClick}>Click</button>
            {isDisabled ? (
                <p>max limit reached</p>
            ) : (
                <p></p>
            )}

            {/* <button onClick={handelDecrementClick}>Decrement</button> */}

            <p>{counter}</p>
        </div>
    )
}

export default Counter1