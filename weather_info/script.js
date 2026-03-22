const API_KEY = 'ac493846c466bf8c7d23f27c06d295a5'
const cityInput = document.querySelector('#city')
const searchBtn = document.querySelector('#searchBtn')
const units     = document.querySelectorAll('.unit')

let currentUnit = 'C'
let lastData    = null

// ── Unit toggle ──────────────────────────────────────
units.forEach(u => {
    u.addEventListener('click', () => {
        units.forEach(x => x.classList.remove('active'))
        u.classList.add('active')
        currentUnit = u.dataset.unit
        if (lastData) render(lastData.current, lastData.forecast)
    })
})

function kelvinTo(k) {
    return currentUnit === 'C' ? Math.round(k - 273.15) : Math.round((k - 273.15) * 9/5 + 32)
}
function unitLabel() { return currentUnit === 'C' ? '°C' : '°F' }

// ── Theme + Day/Night ────────────────────────────────
function setTheme(main, icon) {
    document.body.setAttribute('data-weather', main.toLowerCase())
    // OWM icon ends in 'd' (day) or 'n' (night)
    const isNight = icon && icon.endsWith('n')
    document.body.classList.toggle('is-night', isNight)
}

// ── Clock ────────────────────────────────────────────
function formatDatetime(timezoneOffset) {
    const now = new Date(Date.now() + (timezoneOffset * 1000) + (new Date().getTimezoneOffset() * 60000))
    const opts = { weekday: 'long', day: 'numeric', month: 'long' }
    const date = now.toLocaleDateString('en-GB', opts)
    const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    return `${date} · ${time}`
}

// ── Sunrise / Sunset ─────────────────────────────────
function unixToTime(unix, offset) {
    const d = new Date((unix + offset) * 1000)
    return d.toUTCString().slice(17, 22)
}

// ── Generate mock hourly data ────────────────────────
function buildHourly(data) {
    const baseTemp = data.main.temp
    const icon = data.weather[0].icon.replace(/n$/, 'd')
    const hours = []
    for (let i = 0; i < 8; i++) {
        const h = new Date()
        h.setHours(h.getHours() + i * 3)
        const label = h.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
        const variation = (Math.random() - 0.5) * 4
        hours.push({ time: label, temp: baseTemp + variation, icon })
    }
    return hours
}

// ── Build forecast from real 5-day API data ──────────
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function buildForecast(currentData, forecastData) {
    // Group 3-hourly slots by calendar day
    const byDay = {}
    forecastData.list.forEach(slot => {
        const d   = new Date(slot.dt * 1000)
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        if (!byDay[key]) byDay[key] = []
        byDay[key].push(slot)
    })

    const today    = new Date()
    const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`

    const result = []

    // Day 0 — today from current weather API
    result.push({
        day:  'Today',
        date: `${today.getDate()} ${MONTHS[today.getMonth()]}`,
        maxK: currentData.main.temp_max || currentData.main.temp,
        minK: currentData.main.temp_min || currentData.main.temp,
        icon: currentData.weather[0].icon.replace(/n$/, 'd'),
        desc: currentData.weather[0].description
    })

    // Remaining days from forecast API (skip today's key)
    const futureKeys = Object.keys(byDay).filter(k => k !== todayKey)
    futureKeys.slice(0, 6).forEach(key => {
        const slots = byDay[key]
        const temps = slots.map(s => s.main.temp)
        const maxK  = Math.max(...temps)
        const minK  = Math.min(...temps)
        // Prefer a midday slot for representative icon/description
        const mid   = slots.find(s => {
            const h = new Date(s.dt * 1000).getHours()
            return h >= 11 && h <= 15
        }) || slots[Math.floor(slots.length / 2)]
        const d = new Date(slots[0].dt * 1000)
        result.push({
            day:  DAYS[d.getDay()],
            date: `${d.getDate()} ${MONTHS[d.getMonth()]}`,
            maxK, minK,
            icon: mid.weather[0].icon.replace(/n$/, 'd'),
            desc: mid.weather[0].description
        })
    })

    return result
}

// ── Render ───────────────────────────────────────────
function render(currentData, forecastData) {
    lastData = { current: currentData, forecast: forecastData }

    const temp        = kelvinTo(currentData.main.temp)
    const feelsK      = currentData.main.feels_like
    const description = currentData.weather[0].description
    const humidity    = currentData.main.humidity
    const windSpeed   = currentData.wind.speed
    const pressure    = currentData.main.pressure
    const visibility  = currentData.visibility ? (currentData.visibility / 1000).toFixed(1) + ' km' : 'N/A'
    const weatherMain = currentData.weather[0].main
    const icon        = currentData.weather[0].icon
    const iconURL     = `https://openweathermap.org/img/wn/${icon}@2x.png`

    setTheme(weatherMain, icon)

    // Location
    document.getElementById('locationRow').innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${currentData.name}, ${currentData.sys.country}
    `

    document.getElementById('datetime').textContent = formatDatetime(currentData.timezone)

    document.getElementById('tempHero').innerHTML = `
        <img class="weather-icon-main" src="${iconURL}" alt="${weatherMain}" />
        <span class="val">${temp}</span><span class="deg">${unitLabel()}</span>
    `

    document.getElementById('feelsDesc').innerHTML = `
        <span>Feels like ${kelvinTo(feelsK)}${unitLabel()}</span>
        <span class="condition-badge">
            <span>${weatherMain}</span>
            <span style="opacity:0.55;font-size:0.8em;">· ${description}</span>
        </span>
    `

    const sr = unixToTime(currentData.sys.sunrise, currentData.timezone)
    const ss = unixToTime(currentData.sys.sunset,  currentData.timezone)
    document.getElementById('sunRow').innerHTML = `
        <div class="sun-item"><span class="sun-icon">🌅</span>Sunrise ${sr}</div>
        <div class="sun-item"><span class="sun-icon">🌇</span>Sunset ${ss}</div>
    `

    document.getElementById('detailsPanel').innerHTML = `
        <h4>More Details</h4>
        <div class="details-grid">
            <div class="detail-item"><span class="detail-label">Wind Speed</span><span class="detail-val">${windSpeed} m/s</span></div>
            <div class="detail-item"><span class="detail-label">Humidity</span><span class="detail-val">${humidity}%</span></div>
            <div class="detail-item"><span class="detail-label">Pressure</span><span class="detail-val">${pressure} hPa</span></div>
            <div class="detail-item"><span class="detail-label">Visibility</span><span class="detail-val">${visibility}</span></div>
        </div>
    `

    const hourly = buildHourly(currentData)
    document.getElementById('hourlyPanel').innerHTML = `
        <h4>Today · Hourly</h4>
        <div class="hourly-row">
            ${hourly.map(h => `
                <div class="hour-block">
                    <span class="hour-time">${h.time}</span>
                    <img src="https://openweathermap.org/img/wn/${h.icon}.png" alt="" />
                    <span class="hour-temp">${kelvinTo(h.temp)}°</span>
                </div>
            `).join('')}
        </div>
    `

    // Forecast strip — real varied data per day
    const forecast = buildForecast(currentData, forecastData)
    const strip = document.getElementById('forecastStrip')
    strip.innerHTML = forecast.map((d, i) => `
        <div class="forecast-day" style="animation-delay:${i * 0.06}s">
            <span class="fc-day">${d.day}</span>
            <span class="fc-date">${d.date}</span>
            <img src="https://openweathermap.org/img/wn/${d.icon}@2x.png" alt="${d.desc}" />
            <div class="fc-temps">
                <span class="fc-max">${kelvinTo(d.maxK)}°</span>
                <span class="fc-min">${kelvinTo(d.minK)}°</span>
            </div>
            <span class="fc-desc">${d.desc}</span>
        </div>
    `).join('')
    strip.classList.add('visible')

    document.getElementById('stage').classList.add('visible')
    document.getElementById('landing').classList.add('hidden')
}

// ── Fetch both APIs in parallel ───────────────────────
function fetchWeather(city) {
    if (!city.trim()) return
    const q = encodeURIComponent(city.trim())

    Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${q}&appid=${API_KEY}`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${q}&appid=${API_KEY}`)
    ])
    .then(([r1, r2]) => {
        if (!r1.ok || !r2.ok) throw new Error('City not found')
        return Promise.all([r1.json(), r2.json()])
    })
    .then(([currentData, forecastData]) => {
        render(currentData, forecastData)
    })
    .catch(err => {
        cityInput.style.outline = '2px solid #ff5757'
        setTimeout(() => cityInput.style.outline = '', 1500)
        cityInput.value = ''
        cityInput.placeholder = err.message
        setTimeout(() => cityInput.placeholder = 'Search city…', 2000)
    })
}

// ── Events ───────────────────────────────────────────
searchBtn.addEventListener('click', () => {
    fetchWeather(cityInput.value)
    cityInput.value = ''
})
cityInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        fetchWeather(cityInput.value)
        cityInput.value = ''
    }
})