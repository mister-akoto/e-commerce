import { Moon, Search, ShoppingBagIcon } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div className='shadow-md py-6 px-4 text-primary flex justify-between'>
      <h1 className='text-xl font-bold'>ClothStore</h1>
      <div className='flex space-x-2'>
      <Moon size={30}/>
      <ShoppingBagIcon size={30}/>
      </div>
    </div>
      // <div className='flex items-center space-x-2 border rounded-md px-2 py-1'>
      //   <Search className='' size={20}/>
      // <input  type="text" placeholder='Search Product'  />
      // </div>
  )
}

export default Header
