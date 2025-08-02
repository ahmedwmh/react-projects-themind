export default function List({items,handleDeleteItem,handleCheckedItem}){
   
    return (
    <div className="list">
            <ul>
               {items.map((data,value)=>  (
                <Item 
                key={data.id} 
                details={data} 
                handleDeleteItem={handleDeleteItem}
                handleCheckedItem={handleCheckedItem}
                />
               )  )}
            </ul>

        <div className="actions">
            <select >
            <option value="input">Sort by input order</option>
            <option value="description">Sort by description</option>
            <option value="packed">Sort by packed status</option>
            </select>
            <button >Clear list</button>
        </div>
    </div>
    

    )
}


function Item({details,handleDeleteItem,handleCheckedItem}){
    
   
    return (
                <li>
                    <input type="checkbox" value={details.checked} onChange={()=>handleCheckedItem(details.id)} />
                    <span style={details.checked ? {textDecoration:"line-through"} : {}}>
                    {details.number}-{details.title}
                    </span>
                    <button onClick={()=>handleDeleteItem(details.id)}>❌</button>
                </li>
    )
}