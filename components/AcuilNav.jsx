import React from 'react'
import Link from "next/link";

const AcuilNav = () => {
  return (
    <nav className='flex justify-between items-center p-4 bg-gray-50 h-16'>
        <h1 className='text-2xl font-bold'> ResQAid</h1>
        <ul className='flex gap-4'>
            <li>Accueil</li>
            <li>A propos</li>
            <li>Services</li>
            <li>Contact</li>
            <li>Blog</li>
        </ul>
        <div>
            <Link href="https://resqaid.lovable.app/dashboard" className='bg-blue-500 text-white px-2 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 mr-2'>Get Started</Link>
            </div>
    </nav>
  )
}

export default AcuilNav