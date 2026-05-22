import { useNavigate } from "react-router-dom";
import { ThemeContext } from '../Theme/ThemeProvider'
import React, { useContext, useReducer } from 'react'

const Card = ({ product }) => {
  const navigate = useNavigate();   // 🔥 important

  const {theme} = useContext(ThemeContext) 
  const [cartState,cartDispatch] =  useReducer(cartReducer,cartInitialState)

  const handleMoreInfo = () => {
    navigate(`/product/${product.id}`);  // 👉 dynamic route
  };

    return (
        <div className={`card ${theme=='light' ? 'bg-light text-dark':'bg-dark text-light}'}`}style={{ width: "18rem" }}>
            <img
                src={product?.image}
                className="card-img-top"
                alt={product?.name}
            />

            <div className="card-body">
                <h5 className="card-title">{product?.name}</h5>
                <p className="card-text">₹{product?.price}</p>

                <button className="btn btn-primary me-2" onClick={handleMoreInfo} >
                    Add to Bag
                </button>

                <button className="btn btn-primary">
                    More Info
                </button>
                
            </div>
        </div>
    )
}

export default Card