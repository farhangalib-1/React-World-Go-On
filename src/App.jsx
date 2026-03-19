import { Suspense } from "react"
import Countries from "./components/Countries"
const App = () => {
  const countriesPromies = fetch('https://openapi.programming-hero.com/api/all').then(res=>res.json())
  return (
    <div >
     <Suspense fallback={<p>Countries Data is loading.....</p>}>
        <Countries countriesPromies={countriesPromies}  />
     </Suspense>
    </div>
  )
}

export default App
