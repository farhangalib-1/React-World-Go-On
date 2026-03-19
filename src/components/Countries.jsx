import { use } from "react"
import Country from "./country";

const Countries = ({countriesPromies}) => {
    const countriesData = use(countriesPromies)
    const countries = countriesData.countries
    console.log(countries);
  return (
    <div className="w-10/12 mx-auto mt-6">
        <h1 className="text-6xl font-bold text-center mb-3">Let's Learn about Country</h1>
    <h1 className="text-2xl font-bold mb-3">Total country data: {countries.length} </h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {
            countries.map(el=>
                <Country key={el.cca3.cca3} flag={el.flags.flags.png} name={el.name.common} capital = {el.capital.capital[0]} continents = {el.continents.continents[0]} languages = {Object.keys(el.languages.languages)} population = {el.population.population} region = {el.region.region} />)
        }
        </div>
    </div>
  )
}

export default Countries
