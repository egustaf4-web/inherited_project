import GridCard from "./GridCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function CardGenerator(){

    const [itemsLoaded, setItemsLoaded] = useState(false);
    const [items, setItems] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get("search");

  useEffect(() => {
    async function load() {
      try {
        const url = search
          ? `https://themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`
          : "https://themealdb.com/api/json/v1/1/search.php?f=a";
        const promise = await fetch(url);
        
        // Should return 200
        if (!promise.ok) {
          throw new Error(`Request failed with status ${promise.status}`);
        }

        //Parse data
        const data = await promise.json();

        //Set new states
        setItems(data.meals ?? []);
        setItemsLoaded(true);

      } catch (error) {
        
        //Log Error
        console.log(error);
      }
    }

    load();
  }, [search]);

    

  if (!itemsLoaded){return(<p>Loading..</p>)};

    return(
        <div className= "card-container"> 
            {items.map(r => (<GridCard key= {r.idMeal} recipe= {r}/>))}         
        </div>
    );
}

export default CardGenerator