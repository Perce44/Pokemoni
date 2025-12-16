import styles from "./page.module.css";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function PokemonDetalji({ params }) {
  const { name } = await params;

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  if (!res.ok) {
    return notFound();
  }

  const data = await res.json();
  const spriteUrl = data.sprites.front_default;

  console.log(data.types);

  if (!spriteUrl) {
    return <p>Slika pokemona nije dostupna.</p>;
  }

  return (
    <main className="hero">
      <div className="pokemon-card">
      <h1 className={styles.title}>{data.name}</h1>
      <Image
        src={spriteUrl}
        alt={`Sprite ${data.name}`}
        width={150}
        height={150}
        priority={true}
      />
      <p>ID: {data.id}</p>
      <p>Težina: {data.weight}</p>
      <p>Visina: {data.height}</p>
      </div>
    </main>
  );
}
