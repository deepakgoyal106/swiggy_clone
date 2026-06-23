import { useEffect } from 'react';
import {useParams} from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {addItem} from '../utils/cartSlice';
function RestaurantDetails(){
    let {idd} = useParams();
    const [foodDetailItems, setFoodDetailItems] = useState([])
    useEffect(()=>{
        async function calling(){
            
            const API = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${idd}&submitAction=ENTER`;
            const resp = await axios.get(API);
            setFoodDetailItems(resp.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[2].card.card.itemCards)
        }
        calling()

    },[idd]);
    const dispatch = useDispatch();
    function handleAddItem(foodItem){
        
        dispatch(addItem(foodItem))
    }
    return(
        <div>
            <h1 className='text-center font-bold text-2xl'>List of item's avaialable at restaurant</h1>
            {
                foodDetailItems.map((foodItem)=>{
                    return (
                        <div className="flex w-3/4 mx-auto mb-10 border-b-4 p-4">
                            <div className="flex flex-col w-3/4">
                            <h1>{foodItem.card.info.name}</h1>
                            <h1>{foodItem?.card?.info?.price / 100} /-</h1>
                            <h1>{foodItem.card.info.category}</h1>
                            <button
                            className="border bg-green-300 h-8 relative top-16 right-5 w-15"
                            onClick={() => handleAddItem(foodItem)}
                            >
                            Add +
                            </button>
                            </div>
                            <img
                            className="w-52 h-44 rounded-md border shadow-lg border-gray-100"
                            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`}
                            alt=""
                            />
                            
                            
                        </div>
                    );
                })
            }
        </div>
    )

}

export default RestaurantDetails;