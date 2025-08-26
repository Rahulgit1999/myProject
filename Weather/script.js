document.addEventListener("DOMContentLoaded",()=>{
    const city_input=document.querySelector("#city_input");
    const get_weather_btn=document.querySelector("#get_weather_btn");
    const weater_info=document.querySelector("#weater_info");
    const city_name=document.querySelector("#city_name");
    const temparature=document.querySelector("#temparature");
    const desciption=document.querySelector("#desciption");
    const errormsg=document.querySelector("#errormsg");

    const API_key=`2f27d5157a9c22af8933f024d6bdfb94`;
    get_weather_btn.addEventListener("click",async()=>{
        let city=city_input.value.trim();
        if(!city) return; //""empty string consider as a false
        try{
            let weatherData=await fetchData(city);
            displayData(weatherData);
        }
        catch(error){
            showError();
        }
   

    })
    async function fetchData(city) {
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_key}`;
    const geoResponse = await fetch(geoUrl);
    
    if (!geoResponse.ok) {
        throw new Error("City Not Found");
    }
    const geoData = await geoResponse.json();
    if (geoData.length === 0) {
        throw new Error("City Not Found");
    }

    const { lat, lon } = geoData[0];

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_key}&units=metric`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
        throw new Error("Weather Data Not Found");
    }
    const weatherData = await weatherResponse.json();
    return weatherData;
}


    function displayData(data){
        console.log(data);
        const {name, main , weather}=data;
        city_name.textContent=name;
        temparature.textContent=`temparature: ${main.temp}`;
        desciption.textContent=`weather:${weather[0].description}`;
        weater_info.classList.remove("hidden");
        errormsg.classList.add("hidden");
        
    }
function showError(){
    weater_info.classList.remove("hidden");
    weater_info.classList.add("hidden");
}
})