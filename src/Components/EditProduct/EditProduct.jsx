import "./EditProduct.scss"

import { UseFetch } from "../../Hooks/UseFetch/UseFetch"
import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"

const EditProduct = () => {
    const {id, prodId} = useParams()
    const navigate = useNavigate()
    const {data, isPending, error, setData} = UseFetch(`http://localhost:3000/brands/${id}`)
    const [product, setProduct] = useState(null)
    const [itogo, setItogo] = useState(0)



    useEffect(() => {
        if(data && data.products){
            const prod = data.products.find(p => p.id === prodId )
            setProduct(prod)
        }
        
    }, [data, prodId])


    useEffect(() => {
        if(product){
            const soni = +product.cAmount || 0
            const narxi = +product.cPrice || 0
            setItogo(soni * narxi)
        }
    }, [product])



   

    


    if(isPending) return <p>loading...</p>
    if(error) return <p>xatolik: {error.message}</p>
    if(!product) return <p>xasulot topilmadi</p>


    const handelSubmit = async(e) => {
        e.preventDefault()

        const itogUpDate = {
            ...product,
            itogo: itogo
        }

        const upDateProduct = data.products.map(p => 
            p.id === +prodId ? itogUpDate : p
        )


        await fetch(`http://localhost:3000/brands/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({...data, products: upDateProduct})
        })

        navigate("..")
    }

    
    
    


  return (
    <div className="editProduct">
        <form onSubmit={handelSubmit} className="editProduct-forma">

            <label className="label">
                <span className="label-span">nomi</span>
                <input 
                onChange={(e) => setProduct({...product, maxName: e.target.value})}
                value={product.maxName}
                type="text" 
                className="label-inp" />
            </label>

            <label className="label">
                <span className="label-span">soni</span>
                <input 
                onChange={(e) => setProduct({...product, cAmount: e.target.value})}
                value={product.cAmount}
                type="number" 
                className="label-inp" />
            </label>

            <label className="label">
                <span className="label-span">narxi</span>
                <input 
                onChange={(e) => setProduct({...product, cPrice: e.target.value})}
                value={product.cPrice}
                type="number" 
                className="label-inp" />
            </label>

            <div className="label itogo">
                <p className="itogo-title">itogo:</p>
                <p className="itogo-note">{itogo}</p>
            </div>

            <div className="editProduct-forma-btns">
                <button className="btn" type="button" onClick={()=> navigate(-1)} >bekor qilish</button>
                <button className="btn">saqlash</button>
            </div>

        </form>
    </div>
  )
}

export default EditProduct