'use client'
import { menu } from '../data/menuData'

export default function Menu() {
  return (
    <section id="menu" className="p-10">
      <h2 className="text-3xl font-bold mb-6">Cardápio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {menu.map(item => (
          <div key={item.id} className="p-4 shadow rounded">
            <h3 className="text-xl font-semibold">{item.nome}</h3>
            <p>{item.preco}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
