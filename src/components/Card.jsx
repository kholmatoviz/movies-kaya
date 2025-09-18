import React from 'react'
import { Link } from 'react-router-dom';

function Card({item}) {

    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={item.image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{item.title}</h2>
                    <p>{item.desc}</p>
                    <div className="card-actions justify-end">
                        <Link to={"/movie"} className="btn btn-primary">Watch Movie</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card