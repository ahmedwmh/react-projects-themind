

import './css/style.css';



export default function App(){
   
    return (
   
<div className="app">
    <h1>Our List</h1>
    <form className="add-form" >
      <h3>What do you need for your Shopping ?</h3>
      <select>
         <option >
            1
          </option>
      </select>
      <input type="text" placeholder="Item..."/>
      <button>Add</button>
    </form>

    <div className="list">
      <ul>
         <li>
            <input type="checkbox" />
            <span >
            quantity-description
            </span>
            <button >❌</button>
    </li>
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

    <footer className="stats">
      <em>
           You got everything! Ready to Back Home 🥳
           💼 You have items on your list 💪
      </em>
    </footer>
</div>

    )
}


  