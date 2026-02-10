import React from 'react'

const Nva = () => {

    const handlecliked=(id)=>{
      
        document.getElementById(id).scrollIntoView({
            behavior:"smooth",
            block:"start"
        })
    }
  return (
   <>
   <div   className='bg-gray-200 p-2 w-full fixed  flex justify-between items-center'>
   
   <div  className='text-2xl font-bold font-serif ml-5' >
    THIYAGARAJAN
   </div>


<div className='flex gap-10 mr-5' >
    <button className=' w-20 p-2.5 text-center rounded-2xl   hover:text-white hover:bg-black ' onClick={()=>handlecliked("home")}  >Home</button>
    <button  className=' w-20 p-2.5 text-center rounded-2xl   hover:text-white hover:bg-black ' onClick={()=>handlecliked("about")}   >About</button>
    <button  className=' w-20 p-2.5 text-center rounded-2xl   hover:text-white hover:bg-black ' onClick={()=>handlecliked("contact")}  >contact</button>
</div>





   </div>
   </>
  )
}

export default Nva
