import './Home.css'
import companies from '../data/companies.json'

import { useState,useEffect } from 'react';

function Home(){
    const [companiesData,setCompaniesData]= useState([]);
    const [locaion,setLocation] = useState('');
    const [industry,setIndustry] = useState('');
    const [inputvalue,setInputValue] = useState('');
    const [errorMsg,setErrorMsg] = useState('');
    try{
        useEffect(() =>{
        setCompaniesData(companies)
    },[])
    }catch(error){
        setErrorMsg(error.message);
    }
    const onSelectLocation = (event) =>{
        setLocation(event.target.value);
    }
    const onSelectIndustry = (event) => {
        setIndustry(event.target.value);
    }
    const onEnterInputValue = (event) =>{
        setInputValue(event.target.value);
    }
    const filteredData = companiesData
  .filter(item => inputvalue === "" || item.name.toLowerCase().includes(inputvalue.toLowerCase()))
  .filter(item => locaion === "" || item.location.toUpperCase() === locaion)
  .filter(item => industry === "" || item.industry.toUpperCase() === industry);

    return(
        <div className='Home-container'>
        <h1 className='main-heading'>COMPANIES DIRECTORY</h1>
        <input Type = "text" placeholder='Search companies name here..' className='input' onChange = {onEnterInputValue}/>
         <div className='filters-section'>
            <p>Filter Based on location</p>
            <select className='selector' onChange={onSelectLocation}>
            <option value = "">Select Location</option>
            <option value="BANGALORE">Bangalore</option>
            <option value="MUMBAI">Mumbai</option>
            <option value="HYDERABAD">Hyderabad</option>
            <option value="DELHI">Delhi</option>
            <option value="PUNE">Pune</option>
            <option value="AHMEDABAD">Ahmedabad</option>
            <option value="CHENNAI">Chennai</option>
            <option value="GOA">Goa</option>
            <option value="KOLKATA">Kolkata</option>
            </select>
            <p>Filter Based on Industry</p>
            <select className='selector' onChange={onSelectIndustry}>
            <option value = "">Select Industry</option>
            <option value="SOFTWARE DEVELOPMENT">Software Development</option>
            <option value="MANUFACTURING">Manufacturing</option>
            <option value="FINANCE">Finance</option>
            <option value="HEALTHCARE">Healthcare</option>
            <option value="EDUCATION">Education</option>
            <option value="AGRICULTURE">Agriculture</option>
            <option value="RENEWABLE ENERGY">Renewable Energy</option>
            <option value="ARCHITECTURE">Architecture</option>
            <option value="TOURISM">Tourism</option>
            <option value="FOOD & BEVERAGE">Food & Beverage</option>
            <option value="HOME AUTOMATION">Home Automation</option>
            <option value="CYBERSECURITY">Cybersecurity</option>
            <option value="AEROSPACE">Aerospace</option>
            <option value="FASHION & RETAIL">Fashion & Retail</option>
            <option value="PHARMACEUTICALS">Pharmaceuticals</option>
            <option value="ROBOTICS">Robotics</option>
            <option value="ENVIRONMENTAL">Environmental</option>
            <option value="LOGISTICS">Logistics</option>
            <option value="CONSTRUCTION">Construction</option>
            <option value="TECHNOLOGY">Technology</option>
            <option value="BIOTECHNOLOGY">Biotechnology</option>
            <option value="MEDIA & ENTERTAINMENT">Media & Entertainment</option>
            <option value="AUTOMOTIVE">Automotive</option>
            </select>
         </div>
         <div className = "companies-list">
         {errorMsg&& <p>{errorMsg}</p>}
         {!errorMsg && companiesData.length === 0 && <p>Loading...</p>}
         {filteredData.length === 0 && <p className='matched-paragraph'>No Matched Companies....</p>}
         {!errorMsg && companiesData.length > 0 && filteredData.length > 0 &&(
            <>
                {filteredData.map((companiesDetails)=>(
                <div className='card' key = {companiesDetails.id}>
                <h2 className='heading'>{companiesDetails.name}</h2>
                <p className='Pargraph'>{companiesDetails.industry}</p>
                <p className='Paragraph'>{companiesDetails.location}</p>
                <p className='Paagraph'>{companiesDetails.employees}</p>
                <p className='Paragraph'>{companiesDetails.rating}</p>
                <a href = {companiesDetails.website}>WebSitelink</a>
                </div>
            ))   
            }
            </>
         )}
            </div>
        </div>
         

        )
}

export default Home 