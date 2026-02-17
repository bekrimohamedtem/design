import React from 'react'
import AcuilNav from './AcuilNav'

const Accueil = () => {
  return (
    <div className='h-fit'>
      <AcuilNav/>
      <div className='flex justify-center relative flex-col items-center h-screen my-1'
      style={{
        backgroundImage: "url('https://i.pinimg.com/1200x/cc/e1/f5/cce1f5059d88d802f6aafd51faa6a5e0.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      >
        <h1 className='text-4xl font-bold'>Bienvenue sur ResQAid</h1>
        <p className='text-lg text-center m-10'>ResQAid est une entreprise innovante spécialisée dans la gestion et la livraison de commandes par drones.
        Notre plateforme permet aux utilisateurs de <span className='font-bold'>passer des commandes rapidement</span>, tandis que nos drones assurent une <span className='font-bold'>livraison efficace, sécurisée et entièrement automatisée</span>.
        passer des commandes rapidement, tandis que nos drones assurent une livraison efficace, sécurisée et entièrement automatisée.
        </p> 
         <button className='bg-blue-500 text-white px-2 py-2 rounded-md hover:bg-blue-600 transition-all duration-300'>En savoir plus</button>
  
       </div>
       <div className='m-10 relative'>
        <div className='w-1/2 mb-15'>
        <div className='bg-amber-400 w-[60%]'>
          
        </div>
          <h1  className='text-3xl font-bold '>Drone delivery made simple</h1>
          <h1 className='text-3xl font-bold mb-5'>and fast</h1>
          <p className='w-[50%]'>Test the future of logistics without signing up. DroneLink Platform lets you explore how modern drone operations work, from delivery requests to real-time tracking. Experience the interface that's changing how things move.</p>


        </div>
        <div className='ml-20 flex gap-13 h-[350px]'>
          <img className='h-[250px] w-[500px] rounded-md' src="https://i.pinimg.com/1200x/34/1c/a8/341ca8eeba05c9c4683ce8fc2578b9ea.jpg"alt="drone" />
          <img className='h-[180px] w-[250px] rounded-md absolute right-100 top-50' src="https://i.pinimg.com/736x/2e/4f/62/2e4f62e7e0fb1acd4727df9baa5c93b6.jpg" alt="drone" />
          <img className='h-[250px] w-[280px] rounded-md absolute right-10 top-8 ' src="https://i.pinimg.com/736x/74/fd/ab/74fdab2abb61a01a816ffbfc7399d11a.jpg" alt="drone3" />
        </div>
        <div>
        <hr class="border-t border-gray-300 my-4" />

        </div>
        <div className='w-full m-auto mt-20'>
          <p className='text-center font-semibold mb-10'>instant</p>
          <h1 className='text-3xl ml-[33%] font-bold'>Sign up and Test Our</h1>
          <h1 className='text-3xl ml-[30%] font-bold'>Platform ResQAid instantly</h1>
          <p className='w-[80%]  ml-28 mt-4 mb-3'>Experience the power of ResQAid without any delays. Create your account in just a few seconds and access our advanced drone-delivery management tools right away. Explore real-time tracking, automated dispatching, and smart route optimization — all designed to help you understand how seamless modern logistics can be.</p>
          <div className=''>
            <button className='rounded-md py-1 px-3 ml-[40%] bg-amber-200 '>Sign up</button>
            <button className='rounded-md py-1 px-3 ml-2 mb-10 bg-amber-200 '>arrow</button>
          </div>
          <div className='w-[80%] h-[500px] bg-gray-400 m-auto'  ></div>
        </div>
       </div>
       <hr class="border-t border-gray-300 my-4 w-[93%] m-auto" />
       <div className='flex justify-around mb-4'>
        <div className='w-[40%] '>
       <div class="max-w-6xl mx-auto py-12 grid grid-cols-1 md:grid-cols-2 gap-10 ">

<div class="flex gap-4">
  <div class="w-10 h-10 flex items-center justify-center border-2 border-black rounded">
    ▶
  </div>
  <div>
    <h3 class="text-lg font-semibold">Submit requests fast</h3>
    <p class="text-gray-600 text-sm">
      Choose delivery type, set destination, specify cargo, mark urgency level.
    </p>
  </div>
</div>

<div class="flex gap-4">
  <div class="w-10 h-10 flex items-center justify-center border-2 border-black rounded-full">
    ⏱
  </div>
  <div>
    <h3 class="text-lg font-semibold">Track in real time</h3>
    <p class="text-gray-600 text-sm">
      Watch your drone move across the map with live position updates and status notifications.
    </p>
  </div>
</div>

<div class="flex gap-4">
  <div class="w-10 h-10 flex items-center justify-center border-2 border-black rounded">
    ⬛
  </div>
  <div>
    <h3 class="text-lg font-semibold">Manage everything</h3>
    <p class="text-gray-600 text-sm">
      Administrators control fleet status, battery levels, and mission progress.
    </p>
  </div>
</div>

<div class="flex gap-4">
  <div class="w-10 h-10 flex items-center justify-center border-2 border-black rounded-full">
    🔒
  </div>
  <div>
    <h3 class="text-lg font-semibold">Secure and reliable</h3>
    <p class="text-gray-600 text-sm">
      Encrypted communications and complete audit trails for every operation.
    </p>
  </div>
</div>
<div className=''>
  
 <button className='mr-3 bg-gray-100 border py-2 px-2'>Sign up</button>
 <button>arrow</button>
</div>
</div>

       </div>
       <div className='bg-gray-300 w-[40%] h-[375px]'></div>
       </div>
       
       <hr class="border-t border-gray-300 my-4 w-[93%] m-auto" />

{/*           */}
<div class="max-w-6xl mx-auto px-4 py-16 text-center">
  <p class="text-sm text-gray-500 mb-2">Simple</p>

  <h2 class="text-3xl font-bold mb-4">How it works</h2>

  <p class="text-gray-600 mb-12">
    Three steps separate you from understanding modern drone logistics.
  </p>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="bg-gray-400 p-6 rounded-lg text-left flex flex-col justify-between h-full">
      <div>
        <div class="mb-4">
          <div class="w-8 h-8 bg-gray-500 rounded mb-4"></div>
          <h3 class="text-xl font-semibold text-white mb-2">Users submit their request</h3>
          <p class="text-white text-sm">
            Fill the form, choose your type, set the destination, mark urgency.
          </p>
        </div>
      </div>
      <a href="#" class="mt-auto text-white font-medium underline text-sm">Next &gt;</a>
    </div>

    <div class="bg-gray-400 p-6 rounded-lg text-left flex flex-col justify-between h-full">
      <div>
        <div class="mb-4">
          <div class="w-8 h-8 bg-gray-500 rounded mb-4"></div>
          <h3 class="text-xl font-semibold text-white mb-2">Administrators assign drones</h3>
          <p class="text-white text-sm">
            The dashboard shows available drones. Pick one. Assign the mission.
          </p>
        </div>
      </div>
      <a href="#" class="mt-auto text-white font-medium underline text-sm">Next &gt;</a>
    </div>

    <div class="bg-gray-400 p-6 rounded-lg text-left flex flex-col justify-between h-full">
      <div>
        <div class="mb-4">
          <div class="w-8 h-8 bg-gray-500 rounded mb-4"></div>
          <h3 class="text-xl font-semibold text-white mb-2">Track everything in real time</h3>
          <p class="text-white text-sm">
            Watch the drone move. See the status change. Know where it is.
          </p>
        </div>
      </div>
      <a href="#" class="mt-auto text-white font-medium underline text-sm">Done &gt;</a>
    </div>
  </div>
</div>

{/*          */}


{/*         */}
<div class="max-w-6xl mx-auto my-12 p-6 border-2 border-black flex flex-col md:flex-row">
  <div class="md:w-1/2 flex flex-col justify-center p-6">
    <h1 class="text-3xl font-bold mb-4">Start flying now</h1>
    <p class="mb-6 text-gray-700">No signup required. No friction. Just explore.</p>
    <div class="flex gap-4">
      <button class="bg-black text-white px-6 py-2 rounded">Explore</button>
      <button class="border border-black px-6 py-2 rounded">Learn more</button>
    </div>
  </div>

  <div class="md:w-1/2 flex items-center justify-center bg-gray-200">
    <div  class="object-cover w-full h-full"/>
  </div>
</div>

{/*         */}

{/*     */}
<footer class="bg-gray-900 text-white py-10">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div>
        <h3 class="text-xl font-bold mb-4">ResQAid</h3>
        <p class="text-gray-400">
          Fournir de l'aide et des livraisons rapides grâce à nos drones pour ceux qui en ont besoin.
        </p>
      </div>

      <div>
        <h3 class="text-xl font-bold mb-4">Liens utiles</h3>
        <ul class="space-y-2">
          <li><a href="#" class="hover:text-green-400 transition">Accueil</a></li>
          <li><a href="#" class="hover:text-green-400 transition">Services</a></li>
          <li><a href="#" class="hover:text-green-400 transition">À propos</a></li>
          <li><a href="#" class="hover:text-green-400 transition">Contact</a></li>
        </ul>
      </div>

      <div>
        <h3 class="text-xl font-bold mb-4">Contact</h3>
        <p class="text-gray-400">Email : support@resqaid.com</p>
        <p class="text-gray-400">Téléphone : +213 6 12 34 56 78</p>
        <div class="flex space-x-4 mt-4">
          <a href="#" class="hover:text-green-400 transition">Facebook</a>
          <a href="#" class="hover:text-green-400 transition">Twitter</a>
          <a href="#" class="hover:text-green-400 transition">Instagram</a>
        </div>
      </div>

    </div>

    <div class="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
      &copy; 2026 ResQAid. Tous droits réservés.
    </div>
  </div>
</footer>

{/*    */}
    </div>
  )
}

export default Accueil