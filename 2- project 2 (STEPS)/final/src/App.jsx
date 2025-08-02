

import './index.css';
import { useState } from 'react';
export default function App(){

    const messages = [
        'Learn React ⚛️',
        'Apply for jobs 💼',
        'Invest your new income 🤑',
      ];

      const [counter, setCounter] = useState(0);
      
      function increaseCounter(){
        
        if(counter < 2) {
            setCounter((e)=> ++e);
        }
        
      }
      function decreaseCounter(){
        
        
            if(counter > 0){
                setCounter((e)=> --e);
            }
        
        
      }
     
      console.log(counter);
    return (
       <>

    <div className="steps">
        <div className="numbers">
            <div className={`step-1 ${counter >=0 && "active" }`}>1</div>
            <div className={`step-1 ${counter >=1 && "active" }`}>2</div>
            <div className={`step-1 ${counter >=2 && "active" }`}>3</div>
        </div>

        <p className="message">{messages[counter]}</p>

        <div className="buttons">
            <button className="previous" onClick={decreaseCounter}>Previous</button>
            <button className="next" onClick={increaseCounter}>Next</button>
        </div>
    </div>

       
       </>
    )
    
}