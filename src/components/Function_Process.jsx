import { useState } from "react"

const Function_Process =()=>{
    
    const [count,setCount]=useState(0)

        const doubleTheNumber =(a)=>{

                    setCount(a+count)

                if(count===10)
                    setCount(0)
                return

        }
    
    return(
        <>
        
        <div className="bg-gray-500 p-5 h-100 flex flex-col justify-center items-center">
            
            <div className="text-white font-bold text-5xl p-15">
                <h1>Function_Process</h1>
                <h1 className="text-center p-5">{count}</h1>
            </div>
            <div>
                <button onClick={()=>doubleTheNumber(1)} className="bg-amber-600  w-15 rounded-2xl ">Click</button>
            </div>

        </div>
        
        
        
        </>
    )
}
export default Function_Process;