import React from 'react'
import { Link } from 'react-router-dom';

function Card({ item }) {

    return (
        <div className="card bg-base-100 shadow-lg h-full">
            <figure>
                <img
                    src={item.image}
                    alt="Shoes"
                    className='object-cover h-[250px] w-full'
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{item.title}</h2>
                <p>{item.desc.slice(0, 20)}</p>
                <div className="card-actions justify-end">
                    <Link to={"/movie:id"} className="btn btn-primary">Watch Movie</Link>
                </div>
            </div>
        </div>
    )
}

export default Card;