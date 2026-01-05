import React from "react";


 import {Link} from "react-router-dom";

function Navbar(){

    return(

        <div>

<nav class="navbar navbar-expand-lg navbar-light bg-primary">
  <div class="container-fluid">
    <a class="navbar-brand text-light" href="#">BillRoth</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          {/* <a class="nav-link  text-light" aria-current="page" href="#">Home</a> */}
          <Link to ="/" style={{color:"white",margin:"15px",textDecoration:"none"}}>Home</Link>
        </li>
        <li class="nav-item">
          {/* <a class="nav-link text-light" href="#">Login</a> */}

          <Link to="/login" style={{color:"white",margin:"15px",textDecoration:"none"}}>Login</Link>
        </li>
        <li class="nav-item">
          {/* <a class="nav-link text-light" href="#">Cart</a> */}

          <Link to="/cart" style={{color:"white",margin:"15px",textDecoration:"none"}}>Cart</Link>
        </li>
        
      </ul>
    </div>
  </div>
</nav>


        </div>


    );
}

export default Navbar;