import { useNavigate } from "react-router-dom"
import "./CreateBrand.scss"
// import { UseFetch } from "../../Hooks/UseFetch/UseFetch"
import { v4 as uuidv4 } from "uuid"


import React, { useRef } from 'react'

const CreateBrand = () => {



  const navigate = useNavigate()
  const brandName = useRef()

  const handelSubmit = async(e) => {
    e.preventDefault()
    const newBrand = {
      id: uuidv4(),
      brandName: brandName.current.value,
      products: []
    }

    try{
      await fetch("http://localhost:3000/brands", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(newBrand)
      })
      brandName.current.value =""
      navigate(-1)
    }catch (error) {
      console.log("xatolik", error);
    }
  }

  return (
    <div className="createBrand">
      <div className="createBrand-main">
        <h2 className="createBrand-main-title">yangi firma nomini kiriting</h2>

        <form onSubmit={handelSubmit} className="forma">
          <label className="forma-label">
            <input ref={brandName} type="text" placeholder="brand nomi" required className="forma-label-inp" />
          </label>

          <div className="createBrand-btns">
            <button className="btn" type="button" onClick={() => navigate(-1)} >bekor qilish</button>
            <button className="btn">saqlash</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateBrand