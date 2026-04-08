'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 shadow bg-white">
      <h1 className="font-bold text-xl">Sabor & Arte</h1>
      <div className="flex gap-4">
        <Link href="#menu">Cardápio</Link>
        <Link href="#contato">Contato</Link>
      </div>
    </nav>
  )
}
