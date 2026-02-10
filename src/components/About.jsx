const About = () => {
  return (
    <div id="about" className='min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-4'>
      
      {/* Section Title */}
      <h1 className='text-4xl md:text-5xl text-center font-bold font-serif text-gray-800 mb-12'>
        ABOUT ME
      </h1>

      {/* Cards Container */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
        
        {/* Career Objective Card */}
        <div className='bg-gradient-to-br from-gray-900 to-black text-white p-8 md:p-10 rounded-3xl shadow-2xl hover:shadow-blue-500/20 hover:scale-105 transition-all duration-300'>
          <h2 className='text-red-500 text-2xl md:text-3xl font-bold mb-6'>Career Objective</h2>
          
          <p className='text-gray-200 leading-relaxed text-base md:text-lg'>
            Front-end web developer with strong knowledge of HTML5, CSS3 and JavaScript. 
            Building responsive, accessible and user-friendly web applications. 
            Seeking an entry-level role for opportunity to grow and contribute.
          </p>
        </div>

        {/* Education Card */}
        <div className='bg-gradient-to-br from-gray-900 to-black text-white p-8 md:p-10 rounded-3xl shadow-2xl hover:shadow-blue-500/20 hover:scale-105 transition-all duration-300'>
          <h2 className='text-red-500 text-2xl md:text-3xl font-bold mb-6'>Education</h2>
          
          <div className='space-y-6'>
            <div className='border-l-4 border-red-500 pl-4 hover:border-blue-500 transition-colors duration-300'>
              <h3 className='font-semibold text-lg text-gray-100'>BE (ECE)</h3>
              <p className='text-gray-300'>Chettinad College of Engineering & Technology</p>
              <p className='text-gray-400 text-sm mt-1'>2025 • CGPA: 6.24</p>
            </div>
            
            <div className='border-l-4 border-red-500 pl-4 hover:border-blue-500 transition-colors duration-300'>
              <h3 className='font-semibold text-lg text-gray-100'>Higher Secondary Education</h3>
              <p className='text-gray-300'>Vivekananda Higher Secondary School</p>
              <p className='text-gray-400 text-sm mt-1'>2021 • 84%</p>
            </div>
          </div>
        </div>

      </div>

      {/* Skills Section */}
      <div className='max-w-6xl mx-auto mt-12'>
        <div className='bg-white p-8 rounded-3xl shadow-xl'>
          <h3 className='text-2xl font-bold text-center text-gray-800 mb-6'>Technical Skills</h3>
          <div className='flex flex-wrap justify-center gap-3'>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              HTML5
            </span>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              CSS3
            </span>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              JavaScript
            </span>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              React.js
            </span>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              Tailwind CSS
            </span>
              <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              Node.js
            </span>
            <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              Express.js
            </span>
              <span className='bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-default shadow-md'>
              mongoDB.compass
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;