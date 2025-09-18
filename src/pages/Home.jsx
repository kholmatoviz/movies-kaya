import React from 'react'
import getData from '../hooks/getData'
import Loading from '../components/Loading';
import Cards from '../components/Cards';

function Home() {

    const { loading, data, error } = getData();

    if (loading) {
        return <div className='w-full h-screen flex justify-center items-center'><Loading /></div>
    }


    return (
        <div>
            <Cards />
        </div>
    )
}

export default Home