import ApiCalling from "./ApiCalling"
import RestaurantCard from "./RestaurantCards"
import { useState, useEffect } from "react";
import Search from './Search';

function Body(){
    
    let restArray = ApiCalling();
    const [allRestArray, setAllRestArr] = useState(restArray);
    useEffect(()=>{
        if(restArray && restArray.length)
            setAllRestArr(restArray)
    },[restArray])

    function filterTopRatedRest(restArray){
        setAllRestArr(restArray.filter((restaurant)=>restaurant.info.avgRating >= 4.5))
    }
    function resetFilter(restArray){
        setAllRestArr(restArray)
    }
    return(<div>
        <h1 className="font-bold text-2xl m-8">Restaurants with online food delivery in New Delhi</h1>
        <button onClick={()=>filterTopRatedRest(restArray)} className="border rounded w-1/12 m-2 ml-12 p-2">Rating 4.5+</button>
        <button onClick={()=>resetFilter(restArray)} className="border rounded w-1/12 ml-20 p-2">Reset</button>
        <div className='mx-10 rounded text-xl border'>
            <Search restArray={restArray} setAllRestArr={setAllRestArr}/>
        </div>
        <div className="flex flex-wrap w-10/12 m-auto">
            <RestaurantCard restArray = {allRestArray} />
           
        </div>
    </div>)
}
export default Body