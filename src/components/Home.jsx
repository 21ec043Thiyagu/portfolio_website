import { useNavigate } from 'react-router-dom'
import image1 from '../assets/image1.jpg'

const Home = () => {
  
  return (
  <>
  
  
    

<div id='home' className='bg-black h-200 text-white flex justify-center items-center '   >





<div  className='p-5 m-20  ' >
   <h1 className=' p-2  text-500  font-bold' >Hii,I'M</h1>
   <h1 className='text-6xl p-2  text-500  font-bold' > THIYAGARAJAN</h1>
   <h2 className='text-white p-2 font-medium text-3xl ml-20 '  >Mern - stack developer</h2>
   {/* <p className=' text-white p-2' >Enthusiastic and detail-oriented front-end developer passionate about building responsive,<br />
     accessible and user-friendly web applications.</p><br /> */}
     <div  className='flex gap-2 font-serif'  >
        {/* <div  className='bg-white text-2xl text-black w-50 p-3 text-center rounded-2xl   hover:text-white hover:bg-black ' >
         <button   >Contact Me</button>
    </div>
    <div  className='bg-white text-2xl text-black w-50 p-3 text-center rounded-2xl   hover:text-white hover:bg-black ' >
         <button>Projests</button>
    </div>  */}
     </div>

</div>
 <div  >

<img src={image1} alt=""      className='w-110 h-150 p-4 rounded-full' />







</div>



</div>
  
  </>
  )
}

export default Home
