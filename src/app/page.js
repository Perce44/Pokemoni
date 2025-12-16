import Link from "next/link";

export default async function Home() {

  return (
    <main className="hero">
      <div>
      <h1 className="text-2xl mb-4">Dobrodošli u PokéExplorer!!!</h1>
      <p>PokéExplorer je web aplikacija namijenjena svim ljubiteljima Pokémon svijeta - bez obzira jesi li iskusni trener ili tek započinješ svoje Pokémon putovanje!</p><br/>
      <p>U ovoj aplikaciji možeš:</p><br/>
      <p>🔎 Pretraživati Pokémone po imenu ili tipu</p>
      <p>📂 Pregledati detalje o svakom Pokémonu: visina, težina, slika</p>
      <p>🧬 Filtrirati Pokémone po tipu (Dragon, Ghost)</p>
      <br/><p>Aplikacija je jednostavna za korištenje, brza i pregledna - stvorena s ciljem da ti omogući istraživanje svakog Pokémona na zabavan i informativan način.</p>
      <p>🎉 Pronađi svoje omiljene Pokémone i otkrij koje sve tajne krije Pokédex!</p><br/>
      <Link
          href={`/pokemon`}
          className="px-2 py-1 bg-gray-300"
        >
          Kreni odmah!
      </Link>
      </div>
    </main>
  );
}
