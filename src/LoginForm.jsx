import React from 'react'

const LoginForm = () => {
    const handelChange = (e) => {
        console.log(e.target.value)

    }
    const handelSubmit = (e) => {
        e.preventDefault()
        alert('form submitted')
    }
    return (
        <div>
            <form onSubmit={handelSubmit}>
                <input onChange={handelChange} type="text" />
                <button type="submit">submit</button>
            </form>

        </div>
    )
}

export default LoginForm