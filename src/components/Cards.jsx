import React from 'react'
import useGetData from "../hooks/getData"
import Card from './Card';

function Cards() {

    const { data, error, loading } = useGetData()

    return (
        <div>
            {
                data && data.map((item) => {
                    return <div key={item.id}>
                        <Card item={item}/>
                    </div>
                })
            }
        </div>
    )
}

export default Cards