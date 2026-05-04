import React, { useState } from 'react'
import { FaShoppingBasket } from "react-icons/fa"
import {Route, Link, BrowserRouter as Router, Routes} from 'react-router'
import Order from './Orders';

const showOrders = (props) => {
  let summa = 0
  props.orders.forEach(el => summa += Number.parseFloat(el.price))
  return (<div>
       {props.orders.map(el => (
        <Order onDelete={props.onDelete} key={el.id} item={el} />
       ))}
       <p className='summa'>Cумма: {new Intl.NumberFormat().format(summa)}$</p>
  </div>)
}

const showNothing = () =>{
  return(<div className='empty'>
    <h2>hhhhhhhhh</h2>
  </div>)
}

export default function Header({ orders, onDelete }) {
  const [cartOpen, setCartOpen] = useState(false)

  return (
   <header>
    <div>
         <span className='logo'>Hous Staff</span>
         <ul className='nav'>
          <li >Про нас</li>
          <li>Контакты</li>
          <li>Кабинет</li>
         </ul>
         <FaShoppingBasket onClick={() => setCartOpen(!cartOpen)} className={`shop-cart-button ${cartOpen && 'activ'}`}/> 
    {cartOpen && (
      <div className='shop-cart'>
          {orders.length > 0 ?
          showOrders({ orders, onDelete }) : showNothing()}
      </div>
    )}
    </div>
    

    <div className='presentation'></div>
   </header>
  )
}