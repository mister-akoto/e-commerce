import { Moon, Search, ShoppingBagIcon, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const Header = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false)
  function toggleTheme(){
    if(!isDarkTheme){
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDarkTheme(true)
    }else{
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setIsDarkTheme(false)
    }
  }

  useEffect(()=>{
    const storedTheme = localStorage.getItem('theme')
    if(storedTheme==="dark"){
      document.documentElement.classList.add('dark')
      setIsDarkTheme(true)
    }else{
      document.documentElement.classList.remove('dark')
      setIsDarkTheme(false)
    }

  },[])






  return (
    <div className='shadow-md py-4 px-2 text-primary flex justify-between'>
      <h1 className='text-xl font-bold'>ClothStore</h1>
      <div className='flex space-x-4'>
      {!isDarkTheme?<Moon size={30} className='cursor-pointer' onClick={toggleTheme}/>: <Sun size={30} className='cursor-pointer' onClick={toggleTheme}/>}
      <ShoppingBagIcon size={30} className='cursor-pointer'/>
      </div>
    </div>
      // <div className='flex items-center space-x-2 border rounded-md px-2 py-1'>
      //   <Search className='' size={20}/>
      // <input  type="text" placeholder='Search Product'  />
      // </div>
  )
}

export default Header
