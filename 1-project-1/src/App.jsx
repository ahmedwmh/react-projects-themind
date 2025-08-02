

import { useState } from 'react';
import '../src/css/general.css';
import Card from './components/Card';
import data from './data';

export default function App(){

      const [card_list,setCardList] = useState(data); //[{},{}]

      function deleteList(){
         setCardList([]);
      }
   
    return(
       <main>

             <div>
                <button onClick={deleteList}>Clear All</button>  
             </div>   

            <section className='card_container'>
              

              {
                     card_list.map( (value,index)=> {
                       

                        return (
                           <Card  
                              key={index}
                              {...value}
                              
                              />
                        )


                     })
              }
                 

            </section>
        
         
       </main>
    )
}


