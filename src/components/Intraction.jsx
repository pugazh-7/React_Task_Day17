import { data } from "react-router-dom"

const Intracation=()=>{
    
    let count =0
    
    const ClickData =()=>{

            count++
            let datas = document.getElementById("datas")

            datas.innertext = count

            console.log(count);
            
    }
    const valuesubmit=()=>{
        
    }
    
    
    
    
    return(
        <>
         <div className="bg-cyan-600 h-100 flex justify-center  flex-col gap-5  items-center text-white font-bold text-5xl" >
        <div>
            Intracation-onclick
        </div>
        <h1 > count</h1>
        <div>
            <button onClick={ClickData} className="bg-white text-black  text-2xl p-1 w-30 rounded-2xl">Click Me</button>
        </div>
       </div>
    <section className="mt-5">
             <div className="bg-red-400 h-100 flex justify-center  flex-col gap-5  items-center text-white font-bold text-5xl" >
        <div>
         Onsumbit
        </div>
        <form onSubmit={valuesubmit}>
             <input type="text"placeholder="Enter your name"className="bg-white text-black p-1 rounded-2xl w-100 gap-10  " />
            <input type="submit" value='register'className="bg-white text-black p-1 w-50 ml-6 rounded-2xl" />
        </form>
       </div>

    </section>
        
        </>
    )
}
export default Intracation;