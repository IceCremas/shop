import React, { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header"; 
import Items from "./components/Items";
import Categories from "./components/Categories";
import ShowFullItem from "./components/ShowFullItem";

const initialItems = [
  {
    id: 1,
    img: "chairs.jpg",
    title: "Стул серый",
    desc: "Эргономичный стул из экокожи с мягким сиденьем, идеально подходит для обеденной зоны",
    category: 'chairs',
    price: '49.99'
  },
  {
    id: 2,
    img: "sofas.jpg",
    title: "Диван угловой бежевый",
    desc: "Просторный угловой диван с механизмом трансформации 'еврокнижка', обивка из велюра",
    category: 'sofas',
    price: '349.99'
  },
  {
    id: 3,
    img: "tables.jpg",
    title: "Стол журнальный дуб",
    desc: "Компактный журнальный столик из массива дуба с дополнительной полкой для хранения",
    category: 'tables',
    price: '89.99'
  },
  {
    id: 4,
    img: "beds.jpg",
    title: "Кровать двуспальная",
    desc: "Прочная кровать с ортопедическим основанием и мягким изголовьем, цвет венге",
    category: 'beds',
    price: '299.99'
  },
  {
    id: 5,
    img: "cabinets.jpg",
    title: "Шкаф-купе белый",
    desc: "Вместительный шкаф-купе с зеркальными дверями и тремя отделениями для одежды",
    category: 'cabinets',
    price: '449.99'
  }
]

export default function App() {
  const [orders, setOrders] = useState([])
  const [currentItems, setCurrentItems] = useState(initialItems)
  const [showFullItem, setShowFullItem] = useState(false)
  const [fullItem, setFullItem] = useState(null)

  const addToOrder = (item) => {
    let isInArray = false
    orders.forEach(el => {
      if(el.id === item.id)
        isInArray = true
    })
    if(!isInArray)
      setOrders([...orders, item])
  }

  const deleteOrder = (id) => {
    setOrders(orders.filter(el => el.id !== id))
  }

  const chooseCategory = (category) => {
    if(category === 'all'){
      setCurrentItems(initialItems)
      return
    }
    setCurrentItems(initialItems.filter(el => el.category === category))
  }

  const onShowItem = (item) => {
    if(fullItem && fullItem.id === item.id){
      setShowFullItem(false)
      setFullItem(null)
      return
    }
    setShowFullItem(true)
    setFullItem(item)
  }

  return (
    <div className="wrapper">
      <Header orders={orders} onDelete={deleteOrder}/>
      <Categories chooseCategory={chooseCategory}/>
      <Items onShowItem={onShowItem} items={currentItems} onAdd={addToOrder}/>
      {showFullItem && fullItem && <ShowFullItem onShowItem={onShowItem} item={fullItem} onAdd={addToOrder}/>}
      <Footer />
    </div>
  )
}