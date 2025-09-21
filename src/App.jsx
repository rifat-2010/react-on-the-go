import { Suspense} from "react";

import './App.css'
import Countries from './components/countries'
function App() {


  const countriesPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json());
  return (
    <>
     
      <Suspense fallback={<p>Loading..........</p>}>
      <h1>Hello React , Welcome By Rifatuzzaman</h1>
     <Countries countriesPromise={countriesPromise}>

     </Countries>
      
      </Suspense>

    </>
  )
}

export default App
