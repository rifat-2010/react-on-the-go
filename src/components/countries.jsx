import React, { use, useState } from "react";
import Country from "./country/country";
import "./country/countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setvisitedCountries] = useState([]);
  const[visitedFlags, setVisitedFlags] = useState([]);
  const handleVisitedCountries = (country) => {
    console.log("handle visited country clicked", country);
    // visitedCountries.push(country);
    const newVisitedCountries = [...visitedCountries, country];
    setvisitedCountries(newVisitedCountries);
  };

  const hanvleVisitedFlag = (flag) => {
    console.log("flag need to be added", flag);
    const newVisitedFlags = [...visitedFlags, flag];
setVisitedFlags(newVisitedFlags)
    
    setvisitedCountries
  };
const kelaButton = () => {
  console.log('test for learning.........................................')
}
  const countriesDate = use(countriesPromise);
  const countries = countriesDate.countries;

  return (
    <div>
      <h1>In the countries : {countries.length}</h1>
      <h3>Total country Visited : {visitedCountries.length}</h3>
      <h3>Total Flags Visited : {visitedFlags.length}</h3>
      <ol>
        {visitedCountries.map((country) => (
          <li key={country.ccn3.ccn3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="visited-flag-container">
        {
          visitedFlags.map(flag => <img src={flag}></img>)
        }
      </div>
      <div id="countries">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            hanvleVisitedFlag={hanvleVisitedFlag}
            kelaButton={kelaButton}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
