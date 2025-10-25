import "./BrandDetail.scss"

import { NavLink, Outlet, useParams } from "react-router-dom"
import { UseFetch } from "../../Hooks/UseFetch/UseFetch"

const BrandDetail = () => {

    const {id} = useParams()
    const {data, isPending, error} = UseFetch(`http://localhost:3000/brands/${id}`)

    
    if(isPending) return <p>loading...</p>
    if(error) return <p>xatolik {error.message}</p>
    if(!data) return <p>malumot topilmadi</p>

  return (
    <div className="brandDetail">

      <div className="brandDetail-up">


       <h2 className="brandDetail-up-title">{data.brandName}</h2>
       <nav>

        <NavLink className="btn" to="CreatingProduct" > {data.brandName}dan kelgan maxsulotlarni  ➕</NavLink>

       </nav>
      </div>

       <Outlet/>

        {data.products && data.products.map(prod => (
    <div className="brandDetail-card" key={prod.id}>
      <h4 className="brandDetail-card-title">{prod.maxName}</h4>
      <p>Miqdori: {prod.cAmount}</p>
      <p>Narxi: {prod.cPrice}</p>
      <strong>Jami: {prod.itogo}</strong>
      <p>Sana: {prod.sana}</p>

          <nav>
      <NavLink className="btn" to={`edit/${prod.id}`} >
        ✏ edit
      </NavLink>
          </nav>
    </div>
  ))}
    </div>
  )
}

export default BrandDetail