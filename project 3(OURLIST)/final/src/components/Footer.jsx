export default function Footer({items}){
    console.log(items);

    const total_items = items.length;
    const  itemsChecked = items.filter((value)=>(value.checked)).length;
    const precentage = Math.round( (itemsChecked / total_items) * 100);
    console.log(precentage)


    
    return (
        <footer className="stats">
            <em>
                {
                precentage === 100 ?
                 "You got everything! Ready to Back Home 🥳" 
                 :  
                 `💼 You have ${total_items} Items  on your list 💪 , and you already checked ${itemsChecked}`  
                }
                
            </em>
        </footer>
    )
}