const weatherData={
    city:"Tehran",
    description:"صاف و آفتابی",
    temperature:25,
    maxTemperature:30,
    minTemperature:15
};

function  renderCurrent(data){
    const cityNameElement=document.querySelector('#city-name');
    const descElement=document.querySelector('#weather-status');
    const currentTempElement=document.querySelector('#temperature span');
    const minTempElement=document.querySelector('#min-temperature span');
    const maxTempElement=document.querySelector('#max-temperature span');

    cityNameElement.textContent=data.city;
    descElement.textContent=data.description;
    currentTempElement.textContent=data.temperature;
    minTempElement.textContent=data.minTemperature;
    maxTempElement.textContent=data.maxTemperature;

}
 renderCurrent(weatherData);