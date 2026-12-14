const weatherData={
    city:"تهران",
    description:"صاف وآفتابی",
    temperature:25,
    maxTemperature:30,
    minTemperature:15
};

function  renderCurrent(data){
    const cityNameElement=document.querySelector('#city-name');
    const descElement=document.querySelector('#weather-status');
    const currentTempElement=document.querySelector('#temperature');
    const minTempElement=document.querySelector('#min-temperature');
    const maxTempElement=document.querySelector('#max-temperature');

    cityNameElement.textContent=data.city;
    descElement.textContent=data.description;
    currentTempElement.textContent=data.temperature+"°";
    minTempElement.textContent=data.minTemperature+"°";
    maxTempElement.textContent=data.maxTemperature+"°";

}
 renderCurrent(weatherData);