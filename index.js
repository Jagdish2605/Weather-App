const btn = document.getElementById('searchbtn');
const cityName  = document.getElementById('cityinput');
const API_KEY = 'd17b2c026bf3af0fdf341ca840d514dc';
let result;
const currentlocation = document.getElementById('currentlocation');
async function fetchData(city) {

    try {
        cityName.value = ''
         console.log("city name :-",city)
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    result= await res.json();
    console.log(result)
     if(result.message){
         document.getElementById('secondmaindiv').innerHTML = `<h1>${city}   ${result.message}</h1>`
         return;
    }
    displayWeather(result);
    }
   
    catch(err){
       
    }
   
}
// fetchData()


btn.addEventListener('click',()=>{

    // let inputval = cityName.value;
    // console.log(inputval)
    fetchData(cityName.value)
})


function displayWeather ({name,main,wind,weather}){

    div = `        <div class="degandloc">
          <b id="degreecel">${main.temp}°C</b>
          <b id="degreecel">${weather[0].description}</b>
          <img src='https://openweathermap.org/img/w/${weather[0].icon}.png'>
          <p id="cityname">${name}</p>
        </div>

        <div class="wph">
          <div class="nameandval">
            <p>Wind</p>
            <p id="windval">${wind.speed}km/h</p>
          </div>
          <div class="nameandval">
            <p>Pressure</p>
            <p id="pressureval">${main.pressure}mb</p>
          </div>

          <div class="nameandval">
            <p>humidity</p>
            <p id="humidityval">${main.humidity}%</p>
          </div>
        </div>`
document.getElementById('secondmaindiv').innerHTML = div
}


currentlocation.addEventListener('click',() =>{
    navigator.geolocation.getCurrentPosition((position) =>{
       let lati = position.coords.latitude;
       let longi = position.coords.longitude;
       console.log(lati)
       console.log(longi)
       fetchCurrentLoc(lati,longi)
    })
})

async function fetchCurrentLoc(lati,longi){
    
    try {
        cityName.value = ''
        //  console.log("city name :-",city)
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=${API_KEY}&units=metric`)
    result= await res.json();
    console.log(result)
     if(result.message){
         document.getElementById('secondmaindiv').innerHTML = `<h1>${city}   ${result.message}</h1>`
    }
    displayWeather(result);
    }
   
    catch(err){
       console.log(err.message)
    }
}