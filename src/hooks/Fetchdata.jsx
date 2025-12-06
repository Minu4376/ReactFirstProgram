import React from 'react'
import { useEffect, useState } from 'react'

const Fetchdata = () => {
    const [resourceType, setResourceType] = useState("posts")
    const [items,setItems]=useState([])
    useEffect(() => {
        console.log("render")
    }, [resourceType])


    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/${resourceType}`)
            .then(response => response.json())
            .then(json => setItems(json))
            .catch(error => console.log(error));

    },  [resourceType])
    return (
        <div>
            <h1>{resourceType}</h1>
            <button onClick={() => setResourceType('posts')}>Posts</button>
            <button onClick={() => setResourceType('comments')}>Comments</button>
            <button onClick={() => setResourceType('users')}>Users</button>
            <ul>
               {items.map((item)=>(
                <li>{item.title || JSON.stringify(item)}</li>
                
               )

               )}
            </ul>
        </div>
    )
}

export default Fetchdata