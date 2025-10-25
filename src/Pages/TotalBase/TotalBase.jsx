import { NavLink, Outlet } from "react-router-dom"
import "./TotalBase.scss"

import React from 'react'
import { UseFetch } from "../../Hooks/UseFetch/UseFetch"

const TotalBase = () => {

  const {data, isPending, error} = UseFetch("http://localhost:3000/brands")

  if(isPending) return <p>loading....</p>
  if(error) return <p>xatolik {error.message}</p>


  return (
    <div className="totalBase">

      <div className="totalBase-up">
        <h3 className="totalBase-up-title">yangi brendni qo'shing</h3>
        <nav>
          <NavLink className="btn" to="/CreateBrand" >qoshish</NavLink>
        </nav>
      </div>

      <div className="totalBase-down">

        {data && data.map((brand)=>(
          <nav key={brand.id}>           
            <NavLink className="btn"  to={`/brand/${brand.id}`} >
            {brand.brandName}</NavLink>
          </nav>
          
        ))}
        



      </div>
      <Outlet/>


    </div>
  )
}

export default TotalBase