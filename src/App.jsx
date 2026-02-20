// import React, { useState } from 'react'


// const App = () => {
//   const [num, setNum] = useState(0)
//   function increasing(){
//     setNum(num+1);
//   }
//   function decreasing(){
//     setNum(num-1)
//   }
//   function multiple(){
//     setNum(num+5)
//   }
//   return (
//     <div className='bg-gray-200 flex flex-wrap flex-col p-3 m-2'>

//        <div className=''>
//       <h2 className='p-4 m-2 border-2 w-2xl  bg-amber-100'>the num is {num}</h2>
//       <button onClick={increasing} className='p-1.5 border m-2 border-r-2 bg-red-500 text-white'>increase</button>
//       <button onClick={decreasing} className='p-1.5 border m-2 border-r-2 bg-red-500 text-white' >decrease</button>
//       <button onClick={multiple} className='p-1.5 border m-2 border-r-2 bg-red-500 text-white' >multiple</button>
//       </div>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)

  const increasing = () => setNum(num + 1)
  const decreasing = () => setNum(num - 1)
  const jumpBy5 = () => setNum(num +5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex items-center justify-center">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-[350px] text-center">

        <h1 className="text-2xl font-bold text-gray-700 mb-6">
          React Counter App
        </h1>

        <div className="text-5xl font-extrabold text-indigo-600 mb-8">
          {num}
        </div>

        <div className="flex flex-col gap-4">

          <button 
            onClick={increasing}
            className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition duration-300 shadow-md hover:scale-105"
          >
            Increase
          </button>

          <button 
            onClick={decreasing}
            className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition duration-300 shadow-md hover:scale-105"
          >
            Decrease
          </button>

          <button 
            onClick={jumpBy5}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl transition duration-300 shadow-md hover:scale-105"
          >
            jump by 5
          </button>

        </div>
      </div>
    </div>
  )
}

export default App