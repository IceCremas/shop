import React from 'react'

export default function ShowFullItem({ item, onShowItem, onAdd }) {
  return (
    <div className='item'>
      <img src={"./img/" + item.img} onClick={() => onShowItem(item)} alt={item.title}></img>
      <div className="item__info"> 
        <h2>{item.title}</h2>
        <p>{item.desc}</p>
        <div className='item__row'>
          <b>{item.price}$</b>
          <div className='add-to-cart' onClick={() => onAdd(item)}>+</div>
        </div>
      </div>
    </div>
  )     
}