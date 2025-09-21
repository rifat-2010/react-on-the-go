import React, { useState } from 'react';
import './country.css';
const Country = ({country, handleVisitedCountries, hanvleVisitedFlag, kelaButton}) => {
    // console.log(country.country.area.area);
     const [visited, setvisited] = useState(false)

    const handleVisited = () => {
   setvisited(!visited);
      handleVisitedCountries(country);

// console.log('btn clicked')
    }
    return (
        <div className={`Country ${visited && 'Country-visited'}`}>
                <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common}</h3>
            <h4>Population : {country.population.population}</h4>
            <p>Area : {country.area.area} {country.area.area > 30000 ? " BIg Country" : "Small Country"}</p>
            <button onClick={() => handleVisited()}>{visited ? 'Visite' : 'Not Visited'}</button>
            <button onClick={() => {hanvleVisitedFlag(country.flags.flags.png)}}>Add Visited Flag</button>
            <button onClick={kelaButton}>Test Msg for Console</button>
        </div>
    );
};

export default Country; 