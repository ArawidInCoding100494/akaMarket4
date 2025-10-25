import { useNavigate, useParams } from "react-router-dom"
import "./CreatingProduct.scss"

import { v4 as uuidv4 } from "uuid"
import { useEffect, useRef, useState } from "react"

const CreatingProduct = () => {

    const navigate = useNavigate()
    const {id} = useParams()

    const [brand, setBrand] = useState(null)
    const nomi = useRef()
    const [soni, setSoni] = useState(0)
    const [narxi, setNarxi] = useState(0)
    const itogo = soni * narxi


    useEffect(() => {
        fetch(`http://localhost:3000/brands/${id}`)
            .then(res => res.json())
            .then(data => setBrand(data))
    }, [id])



    const handelSubmit = async(e) => {
        e.preventDefault()  

        const addProduct = {
            id: uuidv4(),
            maxName: nomi.current.value,
            cAmount: soni,
            cPrice: narxi,
            itogo: itogo,
            sana: new Date().toLocaleDateString("uz-UZ")
        }

        const upDateProduct = [...brand.products, addProduct]

        await fetch(`http://localhost:3000/brands/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({products: upDateProduct})
        })
        navigate(`/brand/${id}`)
        window.location.reload()
    }

  return (
    <div className="creatingProduct">
        <div className="creatingProduct-main">
            <h3 className="creatingProduct-main-title">yangi maxsulot qoshish</h3>


            <form onSubmit={handelSubmit} className="forma">

                <label className="forma-label">
                    <span className="forma-label-span">nomi</span>
                    <input ref={nomi}
                    type="text" placeholder="nomi" required className="forma-label-inp" />
                </label>


                 <label className="forma-label">
                    <span className="forma-label-span">soni</span>
                    <input onChange={(e) => setSoni(Number(e.target.value))}
                    type="number" placeholder="soni" required className="forma-label-inp" />
                </label>


                <label className="forma-label">
                    <span className="forma-label-span">narxi</span>
                    <input onChange={(e) => setNarxi(Number(e.target.value))}
                    type="number" placeholder="narxi" required className="forma-label-inp" />
                </label>


                <div className="forma-label itogo">
                    <p className="itogo-title">itogo:</p>
                    <p className="itogo-note">{itogo}</p>
                </div>


                <div className="forma-btns">
                    <button className="btn" onClick={() => navigate(-1)} type="button" >bekor qilish</button>
                    <button className="btn">saqlash</button>
                </div>


            </form>
        </div>
    </div>
  )
}

export default CreatingProduct