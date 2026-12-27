const weatherDescriptions = {
    0:"آفتابی",
    1:"عمدتا صاف",
    2:"نیمه ابری",
    3: "ابری",
    45:"مه",48:"مه",
    51:"نم نم باران",53:"نم نم باران",55:"نم نم باران",
    56:"باران یخ زدن",57:"باران یخ زدن",66:"باران یخ زدن",67:"باران یخ زدن",
    61: "باران",63:"باران",65:"باران",
    71:"برف",73:"برف",75:"برف",
    80:"رگبار باران",81:"رگبار باران",82:"رگبار باران",
    85:"رگبار برف",86:"رگبار برف",
    96:"رعد و برق",97:"رعد و برق",99:"رعد و برق",77: "دانه‌های برف",
95: "رعد و برق"
};
const weatherIcons = {
    0: "./image/day.svg",
    1: "./image/cloudy-day-1.svg",
    2: "./image/cloudy-day-1.svg",
    3: "./image/cloudy.svg",
    45:"./image/cloudy.svg",48:"./image/cloudy.svg",
    51:"./image/rainy-4.svg",53:"./image/rainy-4.svg",55:"./image/rainy-4.svg",56:"./image/rainy-4.svg",57:"./image/rainy-4.svg",61:"./image/rainy-4.svg",63:"./image/rainy-4.svg",65:"./image/rainy-4.svg",66:"./image/rainy-4.svg",67:"./image/rainy-4.svg",
    71:"./image/snowy-4.svg",73:"./image/snowy-4.svg",75:"./image/snowy-4.svg",77:"./image/snowy-4.svg",
    80:"./image/rainy-5.svg",81:"./image/rainy-5.svg",82:"./image/rainy-5.svg",
    85:"./image/snowy-5.svg",86:"./image/snowy-5.svg",
    95:"./image/thunder.svg",96:"./image/thunder.svg",97:"./image/thunder.svg",99:"./image/thunder.svg"
};
//==========================================================================
function getThemeByHour(hour = new Date().getHours()) {
  return (hour >= 6 && hour < 18) ? "day" : "night";
}

function applyTheme(hour) {
  const theme = getThemeByHour(hour);
  document.body.classList.remove("day", "night");
  document.body.classList.add(theme);
}

//=================================================================

function renderPersianDate() {
  const el = document.querySelector("#current-date");
  if (!el) return;

  const formatter = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  el.textContent = formatter.format(new Date());
}
//=================================================================
function  renderCurrent(data,city){
    const cityNameElement=document.querySelector('#city-name');
    const icon=document.querySelector('#weather-icon');
    const descElement=document.querySelector('#weather-status');
    const currentTempElement=document.querySelector('#temperature');
    const minTempElement=document.querySelector('#min-temperature');
    const maxTempElement=document.querySelector('#max-temperature');

    cityNameElement.textContent=city;
    const description = weatherDescriptions[data.current.weather_code];
    descElement.textContent=description;
    icon.src = weatherIcons[data.current.weather_code] ?? "./image/rain.png";
   currentTempElement.innerHTML = `${data.current.temperature_2m}<span>°</span>`;
   maxTempElement.innerHTML = `${data.daily.temperature_2m_max[0]}<span>°</span> حداکثر`;
   minTempElement.innerHTML = `${data.daily.temperature_2m_min[0]}<span>°</span> حداقل`;
}

function renderForecast(data){
    const container=document.querySelector('#forecast-container');
    if(!container) {
        console.error("no Founded");
        return;
    }
    container.innerHTML='';
     for (let i=0;i<7;i++){
        const ul=document.createElement('ul');
        ul.className='card';

        const dayLi=document.createElement('li');
        dayLi.className='li-text';
        dayLi.textContent = new Intl.DateTimeFormat('fa-IR', {
       weekday: 'long'
       }).format(new Date(data.daily.time[i] + 'T12:00:00'));
        ul.appendChild(dayLi);
        
        const iconLi=document.createElement('li');
        const img=document.createElement('img');
        img.src = weatherIcons[data.daily.weather_code[i]] ?? "./image/default.png";
        img.className='cloud-icon';
        iconLi.appendChild(img); 
        ul.appendChild(iconLi);
        const maxTempLi = document.createElement('li');
        maxTempLi.className = 'li-text-Temperature';
        maxTempLi.innerHTML = `${data.daily.temperature_2m_max[i]}<span class="degree">&#176;</span> حداکثر`;
        ul.appendChild(maxTempLi);

    
        const minTempLi = document.createElement('li');
        minTempLi.className = 'li-text-Temperature';
        minTempLi.innerHTML = `${data.daily.temperature_2m_min[i]}<span class="degree">&#176;</span> حداقل`;
        ul.appendChild(minTempLi);
        container.appendChild(ul);
    }
  }

const searchInput = document.querySelector('#city-search');
const cityList = document.querySelector('#city-list');
const searchForm = document.querySelector('.input-and-label');
const cities=["تهران","اصفهان","شیراز"]
function createCityList(citiesList=cities){
  cityList.innerHTML = '';
  cities.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    li.addEventListener('click', () => {
      selectCity(item);
    });
    cityList.appendChild(li);
  });
}
function selectCity(cityName) {
  const errorMessageElement = document.querySelector('#error-message');
  errorMessageElement.textContent = '';
  const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

  fetch(geocodingUrl)
    .then(response=> {
     if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات شهر");
    }
     return response.json();
    })
    .then(data=>{
      if(!data.results ||data.results.length===0){
        const cityNameElement = document.querySelector('#city-name');
        cityNameElement.textContent = "شهر موردنظر پیدا نشد";
        return;
      }
       const city=data.results[0].name;
       const latitude=data.results[0].latitude;
       const longitude=data.results[0].longitude;
       const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
      return fetch(weatherUrl)
    
    .then(response=>{
       if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات آب‌وهوا");
    }
      return response.json();
  })
    .then(apiData => {
     renderCurrent(apiData,city);
     renderForecast(apiData);
   })
  })
.catch(error => {
    errorMessageElement.textContent = error.message;
})
.finally(() => {
      document.body.classList.remove("loading");
    });
 

  searchInput.value = cityName;
  cityList.classList.remove('show');
}


function showCityList() {
  createCityList();
  cityList.classList.add('show');
}
searchInput.addEventListener('focus', showCityList);
searchInput.addEventListener('click', showCityList);
searchInput.addEventListener('input', () => {
  const value = searchInput.value.trim();
  const filtered = cities.filter(item =>
    item.includes(value)
  );
  createCityList(filtered);
  cityList.classList.add('show');
});


document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrapper')) {
    cityList.classList.remove('show');
  }
});
searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const cityName=searchInput.value.trim();
    if(cityName==="")
    {
      return;
    }
    selectCity(cityName)
});
//=================================================
window.addEventListener("DOMContentLoaded", () => {
  setInterval(() => {
    applyTheme();
  }, 60 * 1000);

  const savedCity = localStorage.getItem("selectedCity") || "تهران";
  selectCity(savedCity);
});
const themeButton = document.querySelector("#theme-btn");
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// انتخاب ورودی‌های ساعت
const startTimeInput = document.querySelector("#start-time");
const endTimeInput = document.querySelector("#end-time");

// تبدیل زمان HH:mm به دقیقه
function timeToMinutes(time) {
    const timeParts = time.split(":");

    const hours = Number(timeParts[0]);
    const minutes = Number(timeParts[1]);

    return hours * 60 + minutes;
}

// بررسی و به‌روزرسانی تم
function updateTheme() {
    // دریافت ساعت‌های انتخاب‌شده
    const startValue = startTimeInput.value;
    const endValue = endTimeInput.value;

    // اگر ساعت‌ها انتخاب نشده باشند، کاری انجام نده
    if (!startValue || !endValue) {
        return;
    }

    // تبدیل ساعت‌ها به دقیقه
    const start = timeToMinutes(startValue);
    const end = timeToMinutes(endValue);

    // دریافت زمان فعلی
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let isDarkTime;

    // بازه معمولی
    if (start < end) {
        isDarkTime = currentMinutes >= start && currentMinutes < end;
    }
    // بازه‌ای که از نیمه‌شب عبور می‌کند
    else if (start > end) {
        isDarkTime = currentMinutes >= start || currentMinutes < end;
    }
    // اگر ساعت شروع و پایان یکسان باشند
    else {
        isDarkTime = false;
    }

    // اعمال تم
    document.body.classList.toggle("dark", isDarkTime);
}

// بررسی زمان هنگام تغییر ورودی‌ها
startTimeInput.addEventListener("change", updateTheme);
endTimeInput.addEventListener("change", updateTheme);

// بررسی اولیه هنگام بارگذاری صفحه
updateTheme();

// بررسی مجدد هر دقیقه
setInterval(updateTheme, 60000);