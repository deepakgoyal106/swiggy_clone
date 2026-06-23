import { useState } from "react";
import { useEffect } from "react";
import axios from 'axios';

export default function ApiCalling(){
    const [res, setRest] = useState([]);
    useEffect(()=>{
        async function restaurant(){
            try {
                const response = await axios.get(
                "https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.91460&lng=75.85430&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
                );

                const cards = response.data?.data?.cards;

                const restaurantCard = cards?.find(
                (card) =>
                    card?.card?.card?.gridElements?.infoWithStyle?.restaurants
                );

                const restaurants =
                restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

                setRest(restaurants);
            } catch (error) {
                console.error(error);
            }
            // old One
            // const a = await axios.get('https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.91460&lng=75.85430&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING');
            // setRest(a.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
        }
        restaurant()
    },[])
    return res;
}