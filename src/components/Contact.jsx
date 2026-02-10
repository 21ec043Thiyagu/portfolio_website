import React from 'react'

const Contact = () => {
  return (
    <div id='contact' className='bg-gradient-to-b from-white to-gray-100 py-16 px-4'>
      
      {/* Section Title */}
      <h1 className='text-4xl md:text-5xl text-center font-bold font-serif text-gray-800 mb-4'>
        GET IN TOUCH
      </h1>
      
      <p className='text-center text-gray-600 mb-12 max-w-2xl mx-auto'>
        Feel free to reach out to me for any opportunities or collaborations
      </p>

      {/* Contact Cards Grid */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        
        {/* Email Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>📧</span>
          </div>
          <h2 className='text-red-600 font-bold text-lg mb-2'>EMAIL</h2>
          <a 
            href='mailto:syedthiyagu@gmail.com' 
            className='text-gray-700 hover:text-blue-600 transition-colors duration-300 text-sm break-words'
          >
            syedthiyagu@gmail.com
          </a>
        </div>

        {/* Phone Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>📱</span>
          </div>
          <h2 className='text-red-600 font-bold text-lg mb-2'>PHONE</h2>
          <a 
            href='tel:+919677430709' 
            className='text-gray-700 hover:text-blue-600 transition-colors duration-300 text-sm'
          >
            +91 9677430709
          </a>
        </div>

        {/* Location Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>📍</span>
          </div>
          <h2 className='text-red-600 font-bold text-lg mb-2'>LOCATION</h2>
          <p className='text-gray-700 text-sm'>
            Chennai, India
          </p>
        </div>

        {/* LinkedIn Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center group'>
          <div className='bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300'>
            <span className='text-3xl'>💼</span>
          </div>
          <h2 className='text-red-600 font-bold text-lg mb-2'>LINKEDIN</h2>
          <a 
            href='https://linkedin.com/in/thiyagarajan-s-66036233a' 
            target='_blank'
            rel='noopener noreferrer'
            className='text-gray-700 hover:text-blue-600 transition-colors duration-300 text-sm break-words'
          >
            View Profile
          </a>
        </div>

      </div>

      {/* Footer */}
      <div className='text-center mt-8 text-gray-600 pb-4'>
        <p>© 2025 Thiyagarajan. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Contact