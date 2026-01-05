import React from "react";
function Cart(){
    return (
        <div className="container mt-5">

         <table className=" table table-primary">
  <thead>
    <tr>
      <th scope="col">SNO</th>
      <th scope="col">Image</th>
      <th scope="col">Product</th>
      <th scope="col">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>Laptop</td>
      <td>Laptop</td>
      <td>Rs.35000</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Speaker</td>
      <td>Speaker</td>
      <td>Rs.2000</td>
    </tr>
   
  </tbody>
 </table>
        </div>
    );
}

export default Cart;