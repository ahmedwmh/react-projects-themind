

import { useState } from 'react';
import Footer from './components/Footer';
import Form from './components/Form';
import List from './components/List';
import Logo from './components/Logo';
import './css/style.css';



export default function App(){
  const [items,setItems] = useState([]);
    
    function handleDeleteItem(id){
        setItems((product)=>product.filter(
            (it)=>it.id !== id)
        );
    }

    function handleCheckedItem(id){
        setItems(
            (product) =>
                product.map(
                    (it) => it.id === id ? {...it, checked: !it.checked} : it
                    )
        )
    }



    


    return (
   
    <div className="app">
        <Logo />
        <Form setItems={setItems} items={items}/>
        <List 
        items={items} 
        handleDeleteItem={handleDeleteItem} 
        handleCheckedItem={handleCheckedItem}/>

        <Footer items={items}/>  
        
    </div>

    );
}


  