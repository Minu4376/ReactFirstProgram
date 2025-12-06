import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'

const FetchWithAxios = () => {
    const [resourceType, setResourceType] = useState("posts")
    const [items, setItems] = useState([])
    useEffect(() => {
        console.log("render")
    }, [resourceType])


    // useEffect(() => {
    //     fetch(`https://jsonplaceholder.typicode.com/${resourceType}`)
    //         .then(response => response.json())
    //         .then(json => setItems(json))
    //         .catch(error => console.log(error));

    // }, [resourceType])


    //async await

    useEffect(() => {
        const fetchdata = async () => {
            try {
                const { data } = await axios.get(`https://jsonplaceholder.typicode.com/${resourceType}`)
                console.log(data)
                setItems(data)
            } catch (error) {

            }
        }
        fetchdata()
    }, [resourceType])


    return (
        <div>
            <h1>{resourceType}</h1>
            <button onClick={() => setResourceType('posts')}>Posts</button>
            <button onClick={() => setResourceType('comments')}>Comments</button>
            <button onClick={() => setResourceType('users')}>Users</button>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>{item.title || JSON.stringify(item)}</li>

                )

                )}
            </ul>
        </div>
    )
}

export default FetchWithAxios