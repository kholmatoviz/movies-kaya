import React from 'react'
import useGetData from '../hooks/getData';


function FilterSearch() {

    const { loading, data, error } = useGetData();

    console.log(data);


    return (
        <div>
            
        </div>
    )
}

export default FilterSearch