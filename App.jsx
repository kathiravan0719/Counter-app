import { useState } from "react"


const App = () => {

const [count,setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-6">CounterApp</h1>
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col items-center ">
        <p className="text-5xl font-semibold mb-6">{count}</p>
        <div className="flex gap-4">
          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold  px-6 py-2 rounded-lg transition"  onClick={() => setCount(count-1)}>-</button>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2 rounded-lg transition"  onClick={()=> setCount(0)}>RESET</button>
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition" onClick={()=> setCount(count+1)}>+</button>
        </div>
      </div>
    </div>
  )
}

export default App