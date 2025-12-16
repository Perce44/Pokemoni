"use client";

import { useState, useEffect } from "react";
import Link from "next/link";


export default function DragonPokemon() {
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const limit = 20;
 
 
 useEffect(() => {
    fetch("https://pokeapi.co/api/v2/type/dragon")
      .then((res) => res.json())
      .then((data) => {

        const dragonPokemoni = data.pokemon.map((entry) => entry.pokemon);
        const paginacija = dragonPokemoni.slice(offset, offset + limit);

        setPokemons((prev) => [...prev, ...paginacija]);
      });
  }, [offset]);





  return (
    <main className="p-4">
      <h1 className="text-2xl mb-4">Dragon Pokemoni</h1>
      <ul className="space-y-1 mb-4">
        {pokemons.map((p, index) => (
          <li key={index}>
            <Link href={`/pokemon/${p.name}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
      <button
        onClick={() => {
          setOffset((off) => off + limit);
        }}
        className="bg-blue-600 text-white px-3 py-1 rounded hover:text-red-400"
      >
        Učitaj još...
      </button>
    </main>
  );
}
