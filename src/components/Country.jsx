import { useState } from "react"

const Country = ({flag, name, capital, continents, population, region}) => {
  const [visited, setvisited] = useState(false)
  const handleBtn = ()=>{
      setvisited(!visited)
  }
  return (
    <div>
      <div className="rounded-2xl shadow-2xl h-full text-left p-4">
            <img className="w-full h-66 inline-block rounded-sm" src={flag} alt="" />
            <h1 className="text-2xl font-bold">Country name: {name}</h1>
            <p> <span className="font-bold">Capital Name:</span> {capital}</p>

            <p> <span className="font-bold">Continents:</span> {continents}</p>
            <p><span className="font-bold">Population:</span> {population}</p>
            <p><span className="font-bold">Region:</span> {region}</p>
            <button onClick={handleBtn} className={`${visited && 'bg-[#00CEC8] border-0'} border px-4 py-2 rounded-lg mt-2 font-bold`}>{visited? 'visited':'Not Visited' }</button>
            
      </div>
    </div>
  )
}

export default Country
