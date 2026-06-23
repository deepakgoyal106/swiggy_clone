function Search({restArray, setAllRestArr}){
    function handleRestSearch(searchedText){
        let a = restArray.filter((rest)=>rest.info.name.toLowerCase().includes(searchedText.toLowerCase()));
        setAllRestArr(a);
    }
    return(
        <div>
            <input type="text" onChange={(e)=>handleRestSearch(e.target.value)}/> 
        </div>
    )
}

export default Search;