import React,{ useState} from 'react'
import ItemForm from './ItemForm'
import ItemList from './ItemList';
const Home = () => {
    const [items, setItems] = useState([]);
  return (
    <div>
        <ItemForm items={items} setItems={setItems} />
        <ItemList items={items} setItems={setItems} />
    </div>
  )
}

export default Home