

//  imports from react
import { useState } from 'react'


// rrd imports
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'

// style
import './App.scss'

// hooks
import {UseFetch} from "./Hooks/UseFetch/UseFetch"

// layOuts
import RootLayOut from "./LayOuts/RootLayOut/RootLayOut"

// pages
import DailyTrade from "./Pages/DailyTrade/DailyTrade"
import TotalBase from "./Pages/TotalBase/TotalBase"
// import DailyTrade from "./Pages/DailyTrade/DailyTrade"


// components
import CreateBrand from "./Components/CreateBrand/CreateBrand"
// import Polwon from "./Components/Polwon/Polwon"
import BrandDetail from "./Components/BrandDetail/BrandDetail"
import CreatingProduct from "./Components/CreatingProduct/CreatingProduct"
import EditProduct from "./Components/EditProduct/EditProduct"





function App() {

  const [url, setUrl] = useState("http://localhost:3000/brands")

  const {data, isPending, error, setData} = UseFetch(url)

  const routes = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<RootLayOut/>} >

        <Route path="/" element={<TotalBase/>} >

          <Route path='CreateBrand' element={<CreateBrand/>} />

          <Route path='brand/:id' element={<BrandDetail/>} >
          <Route path='CreatingProduct' element={<CreatingProduct/>} />
          <Route path='edit/:prodId' element={<EditProduct/>} />
          </Route>

        </Route>
      </Route>
    )
  )

  return (
    <>
    <RouterProvider router={routes} />
    </>
  )
}

export default App
