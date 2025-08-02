import { useState } from 'react';


export default function Form({setItems,items}){




    const [title,setTitle] = useState("");
    const [number,setNumber] = useState(1);



    function handleSubmit(e){
        e.preventDefault();

        
        if (!title) return ;

        const dynamic_id = crypto.randomUUID(); //uniqueValue

        const dynamic_item = {
            id:dynamic_id,
            title:title,
            number:number,
            checked:false,
        }

        setItems([...items,dynamic_item]);

        setTitle("");
        setNumber(1);

    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <h3>What do you need for your Shopping ?</h3>

            <select value={number} onChange={(e)=>setNumber(e.target.value)}>
               {
                Array.from({length:20}, (_,index)=> (index+ 1)).map((data,index)=>(
                    <option key={data} value={data}>
                        {data}
                    </option>
                ))
               }
            </select>
            <input 
            value={title}
            type="text" 
            placeholder="Item..." 
            onChange={(e)=> setTitle(e.target.value)}

            />
            <button>Add</button>
        </form>
    )
}