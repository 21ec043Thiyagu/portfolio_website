const Certificate = () => {
  return (
    <div id="projects" className='min-h-screen bg-gradient-to-b from-gray-100 to-white py-16 px-4'>
      
      {/* Section Title */}
      <h1 className='text-4xl md:text-5xl text-center font-bold font-serif text-gray-800 mb-4'>
        PROJECTS
      </h1>
      
      <p className='text-center text-gray-600 mb-12 max-w-2xl mx-auto'>
        Here are some of my recent web development projects
      </p>

      {/* Projects Grid */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        
        {/* Project 1 - Bakery Booking Website */}
        <div className='bg-gradient-to-br from-gray-800 to-gray-900 text-white p-6 md:p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>🍰</span>
          </div>
          
          <h2 className='text-red-500 text-xl md:text-2xl font-bold mb-4 capitalize'>
            Bakery Booking Website
          </h2>
          
          <p className='text-gray-300 leading-relaxed text-sm md:text-base'>
            Designed and developed a bakery booking website using React and Tailwind CSS that allows users to browse products and place advance orders easily. Provides a smooth, responsive user interface for selecting items, customizing orders.
          </p>
          
          <div className='mt-6 flex flex-wrap gap-2'>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>React</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>Tailwind CSS</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>E-commerce</span>
            <a href="https://bakerybooking.vercel.app/"  className='bg-gray-700 text-xs px-3 py-1 rounded-full' ><strong>view</strong></a>
          </div>
          
        </div>

        {/* Project 2 - CRM Login Project */}
        <div className='bg-gradient-to-br from-gray-800 to-gray-900 text-white p-6 md:p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>🔐</span>
          </div>
          
          <h2 className='text-red-500 text-xl md:text-2xl font-bold mb-4'>
            CRM Login Project
          </h2>
          
          <p className='text-gray-300 leading-relaxed text-sm md:text-base'>
            Designed and developed a CRM login project using React and Tailwind CSS that provides secure user authentication and role-based access. The system offers a clean, responsive interface for user login, validation, and basic CRM dashboard access.
          </p>
          
          <div className='mt-6 flex flex-wrap gap-2'>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>React</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>Tailwind CSS</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>Authentication</span>
             <a href=""  className='bg-gray-700 text-xs px-3 py-1 rounded-full' ><strong>view</strong></a>
          </div>
        </div>

        {/* Project 3 - Personal Portfolio Website */}
        <div className='bg-gradient-to-br from-gray-800 to-gray-900 text-white p-6 md:p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>💼</span>
          </div>
          
          <h2 className='text-red-500 text-xl md:text-2xl font-bold mb-4'>
            Personal Portfolio Website
          </h2>
          
          <p className='text-gray-300 leading-relaxed text-sm md:text-base'>
Designed and developed a personal portfolio website using React and Tailwind CSS to showcase projects, skills, and professional details.
The website features a modern, responsive design with smooth navigation and optimized user experience across devices.
          </p>
          
          <div className='mt-6 flex flex-wrap gap-2'>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>HTML5</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>CSS3</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>JavaScript</span>
            <span className='bg-gray-700 text-xs px-3 py-1 rounded-full'>React</span>
          </div>
        </div>

      </div>

      {/* Call to Action */}
      <div className='text-center mt-12'>
        <p className='text-gray-600 mb-4'><strong>Want to see more of my work?</strong></p>
        {/* <button className='bg-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 hover:scale-105 transition-all duration-300 shadow-lg'>
          View GitHub
        </button> */}
        <a href="https://github.com/21ec043Thiyagu" className='bg-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 hover:scale-105 transition-all duration-300 shadow-lg' >View Github</a>
      </div>

    </div>
  );
}

export default Certificate;

// 