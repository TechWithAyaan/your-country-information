let btn = document.getElementById("get-btn");
let img = document.querySelector("img");
let cardTitle = document.querySelector(".card-title");
let detailes = document.querySelector(".card-text");
function getData() {
  let data = navigator.geolocation.getCurrentPosition(
    function (sucess) {
      console.log(sucess);
      const { longitude, latitude } = sucess.coords;
    //   console.log(longitude, latitude);

    const getDetailes = (latitude, longitude) => {
        console.log(latitude,longitude)
     }
     getDetailes(latitude,longitude)
     let apiRes = fetch(`https://geocode.xyz/${latitude},${longitude}?geoit=JSON&auth=108358676102951920793x73268`).then((res) => res.json()).then((data) => {
        console.log(data)
    const {country} = data
    
    getCountryDetailes = async (country)  => {
       let res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
       let countryData = await res.json();
       console.log(countryData);
       img.src = countryData[0].flags.svg;
       cardTitle.innerText = countryData[0].name.common;
       detailes.innerText = `Population: ${countryData[0].population.toLocaleString()}\nRegion: ${countryData[0].region}\nCapital: ${countryData[0].capital[0]}`;
    }
    getCountryDetailes(country)})
   
    },
    function (error) {
      console.log(error);
    }
  );
}
btn.addEventListener("click", getData);

