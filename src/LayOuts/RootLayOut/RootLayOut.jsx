import "./RootLayOut.scss"

import { NavLink, Outlet } from "react-router-dom"

const RootLayOut = () => {
  return (
    <div className="rootLayOut">
      <header className="rootLayOut-header">

        <h1 className="rootLayOut-header-title">Aka-Market4</h1>

          <nav className="rootLayOut-header-nav">
          <NavLink className="rootLayOut-header-nav-navLink" to="/" >baza</NavLink>
          <NavLink className="rootLayOut-header-nav-navLink" to="" >kunlik savdo</NavLink>
          <NavLink className="rootLayOut-header-nav-navLink" to="" >xisobotlar</NavLink>
        </nav>

      </header>


      <main className="rootLayOut-main container">
      
        <div className="rootLayOut-main-sections">
          <Outlet/>
        </div>

      </main>
    </div>
  )
}

export default RootLayOut