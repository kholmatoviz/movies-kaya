import React from 'react'
import useGetData from "../hooks/getData"
import Card from './Card';

function Cards() {

    const { data, error, loading } = useGetData()

    return (
        <div className='grid lg:grid-cols-4 md:grid-cols-2 gap-5 p-5'>
            {
                data && data.map((item) => (
                    <div key={item.id}><Card item={item} /></div>
                ))
            }
        </div>
    )
}

export default Cards