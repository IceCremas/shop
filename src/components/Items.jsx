import React from 'react'
import Item from './Item'

export default function Items({ items, onShowItem, onAdd }) {
  return (
    <main>
      {items.map(el => (
        <Item onShowItem={onShowItem} key={el.id} item={el} onAdd={onAdd}/>
      ))}
    </main>
  )
}