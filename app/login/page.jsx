import React from 'react'
import Link from "next/link"

const page = () => {
  return (
    <div class="min-h-screen w-[50%] flex items-center m-auto justify-center bg-gradient-to-b from-white to-blue-50 p-4">

  <div class="w-full m-auto bg-white rounded-2xl shadow-lg p-8">

    <div class="flex flex-col items-center mb-6">
      

      <h1 class="mt-3 text-3xl font-bold text-blue-700">ResQAid</h1>
      <p class="text-gray-500 -mt-1">Delivery Platform</p>
    </div>

    <h2 class="text-center text-2xl font-bold mb-2">Bienvenue</h2>
    <p class="text-center text-gray-500 mb-6">
      Connectez-vous ou testez l'interface en mode démo
    </p>

    <div class="grid grid-cols-2 bg-gray-100 rounded-lg mb-6 overflow-hidden">
      <button className="py-2 font-semibold bg-gray-300 shadow">Connexion</button>
      <button class="py-2 font-semibold text-gray-600">Inscription</button>
    </div>

    <form class="space-y-5">

      <div>
        <label class="block mb-1 font-medium">Email</label>
        <input 
          type="email"
          placeholder="votre@email.com"
          class="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2"
        />
      </div>

      <div>
        <label class="block mb-1 font-medium">Mot de passe</label>
        <input 
          type="password"
          placeholder="••••••••"
          class="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2"
        />
      </div>

      <Link 
  href="https://resqaid.lovable.app/dashboard"
  className="w-full block text-center py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-lg shadow-lg"
>
  Se connecter
</Link>

    </form>

  </div>
</div>

  )
}

export default page