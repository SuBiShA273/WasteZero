import { SearchIcon,Bell } from 'lucide-react';


const Navbar = () => {
  return (
    <>
      <nav className='fixed top-0 left-0 right-0 h-16 z-50 bg-[#344e41] w-full'>
        <div className='flex justify-between items-center h-full px-6'>
          {/* left panel - logo */}
          <div className='flex items-center'>
            <img src="./recycle.svg" alt="WasteZero Logo" className="size-11 rounded-full" />
            <span className="ml-2 text-xl font-semibold text-white">WasteZero</span>
          </div>
          
          {/* center - navigation items */}
          {/* <div className='flex space-x-6'>
            {["Dashboard", "Opportunities", "Schedule Pickup", "Message", "My Profile"].map((key, index) => {
              return (
                <p key={index} className='p-2 text-[#dad7cd] hover:text-white cursor-pointer transition-colors duration-200 hidden lg:flex'>{key}</p>
              )
            })}
          </div> */}

          {/* right panel - search and avatar */}
          <div className='flex items-center gap-5'>
            <div className='flex items-center border border-gray-300 rounded-full px-3 py-1 bg-white focus-within:ring-2 focus-within:ring-gray-300 focus-within:ring-opacity-50 transition-all duration-200'>
              <SearchIcon className='text-gray-400 size-5 mr-2 flex-shrink-0' />
              <input type="text" placeholder="Search opportunities..." className="outline-none bg-transparent flex-1 text-gray-700 placeholder-gray-400" />
            </div>
            <div>
                <button>
        <Bell className='text-white'/>
      </button>
            </div>
            <div className='flex avatar'>
              <div className='size-10 bg-[#dad7cd] opacity-70 hover:opacity-100 rounded-full cursor-pointer transition-opacity duration-200'>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;