
class Wanderlust {


    constructor() {
        this.availableCountries = document.querySelector("#stat-countries")
        this.holidaysThisYear = document.querySelector("#stat-holidays")
        this.eventsWorldwide = document.querySelector("#stat-events")
        this.selectedCountryCode;
        this.selectedCountryName;
        this.selectedYear;
        this.countryFlag = document.getElementById("selected-country-flag")
        this.selectCountryName = document.getElementById("selected-country-name")
        this.holidaysContent = document.getElementById("holidays-content")
        this.savedholidaysContent = this.holidaysContent.innerHTML
        this.weatherContent = document.getElementById("weather-content")
        this.savedWeatherContent = this.weatherContent.innerHTML
        this.eventsContent = document.getElementById("events-content")
        this.savedEventsContent = this.eventsContent.innerHTML
        this.selectCountry = document.getElementById("global-country")
        this.globalYear = document.getElementById("global-year")
        this.longWeekendsContainer = document.getElementById("lw-content")
        this.savedlongWeekends = this.longWeekendsContainer.innerHTML
        this.savedPlans = document.querySelector("#stat-saved")
        this.savedPlansHolidays
        this.savedPlansWeekends
        this.planedContainer = document.getElementById("plans-container")
        this.clearSelectionBtn = document.getElementById("clear-selection-btn")
        this.currentDateTime = document.querySelector("#current-datetime")



        this.savedHolidays = []

        this.savedDataHolidays = localStorage.getItem("savedHolidays")
        if (this.savedDataHolidays) {
            this.savedHolidays = JSON.parse(this.savedDataHolidays)
            this.savedPlansHolidays = this.savedHolidays.length
        }
        else {
            this.savedPlansHolidays = 0
        }
        this.savedWeekends = []
        this.savedDataWeekends = localStorage.getItem("savedWeekends")
        if (this.savedDataWeekends) {
            this.savedWeekends = JSON.parse(this.savedDataWeekends)
            this.savedPlansWeekends = this.savedWeekends.length
        }
        else {
            this.savedPlansWeekends = 0
        }
        this.savedPlans.textContent = this.savedPlansHolidays + this.savedPlansWeekends


        this.dateAndTime()
        this.navigation()
        this.selectYourDestination()
        this.myPlans()
        this.CurrencyConverter()
    }
     

    //  <-- ==================== MY PLANS VIEW ==================== -->
    myPlans() {
        let allSavedPlans = document.getElementById("filter-all-count")
        let savedHolidays = document.getElementById("filter-holiday-count")
        let savedWeekends = document.getElementById("filter-lw-count")
        let clearAllPlansBtn = document.getElementById("clear-all-plans-btn")
        this.startExploring()

        savedHolidays.textContent = this.savedHolidays.length
        savedWeekends.textContent = this.savedWeekends.length
        allSavedPlans.textContent = this.savedPlansHolidays + this.savedPlansWeekends

        let plansContainer = document.getElementById("plans-container")
        let plansContent = plansContainer.querySelector("#plans-content")
        let savedPlansContent = plansContent.innerHTML
        if (this.savedHolidays.length > 0 || this.savedWeekends.length > 0) {
            plansContent.innerHTML = ""
        } else {
            plansContent.innerHTML = savedPlansContent
        }

        //  <-- ==================== PRINTING SAVED HOLIDAYS ==================== -->

        let planedHolidays = document.getElementById("planed-holiday-card-template")
        for (const item of this.savedHolidays) {
            let holiday = item.jsonData;
            let planedHoliday = planedHolidays.content.cloneNode(true)
            let day = planedHoliday.querySelector(".day")
            let month = planedHoliday.querySelector(".month")
            let holidayLocalName = planedHoliday.querySelector(".local-name")
            let holidayName = planedHoliday.querySelector(".holiday-name")
            let dayChar = planedHoliday.querySelector(".holiday-day-badge")
            let type = planedHoliday.querySelector(".holiday-type-badge")

            let holidayDate = new Date(holiday.date)
            let holidayDay = holidayDate.getDate()
            let holidayDayName = holidayDate.toLocaleString('en-US', { weekday: 'long' })
            let holidayMonth = holidayDate.toLocaleString('en-US', { month: 'short' })
            day.textContent = holidayDay
            month.textContent = holidayMonth
            dayChar.textContent = holidayDayName
            holidayLocalName.textContent = holiday.localName
            holidayName.textContent = holiday.name
            type.textContent = holiday.types[0]
            this.planedContainer.append(planedHoliday)
        }

        //  <-- ==================== PRINTING SAVED WEEKENDS ==================== -->
        let planedWeekendsCard = document.querySelector(".planed-weekend-card-template")
        let counter = 0
        for (const item of this.savedWeekends) {
            let weekend = item.jsonData
            let planedWeekends = planedWeekendsCard.content.cloneNode(true)
            let numberOfWEDays = planedWeekends.getElementById("numberOfWEDays")
            let numberOfWE = planedWeekends.getElementById("num-of-weekend")
            let weekendDate = planedWeekends.querySelector(".lw-dates")
            let ifDaysOffNeeded = planedWeekends.querySelector(".lw-info-box")
            numberOfWEDays.textContent = weekend.dayCount
            numberOfWE.innerHTML = counter++;
            weekendDate.textContent = weekend.startDate
            ifDaysOffNeeded.innerHTML = weekend.needBridgeDay ? `<i class="fa-solid fa-info-circle"></i> Requires taking a bridge day off.` : `<i class="fa-solid fa-check-circle"></i> No extra days off needed!`
            this.planedContainer.appendChild(planedWeekends)
        }
        let flag = 0
        clearAllPlansBtn.addEventListener("click", (e) => {
            flag = 1
            e.preventDefault()
            this.savedHolidays = []
            localStorage.removeItem("savedHolidays")
            this.savedWeekends = []
            localStorage.removeItem("savedWeekends")
            this.savedPlansHolidays = this.savedHolidays.length
            this.savedPlansWeekends = this.savedWeekends.length
            this.savedPlans.textContent = this.savedPlansHolidays + this.savedPlansWeekends
            allSavedPlans.textContent = 0
            savedHolidays.textContent = 0
            savedWeekends.textContent = 0
            this.planedContainer.innerHTML = ""
            this.planedContainer.innerHTML = savedPlansContent
            this.startExploring()
        })
    }

    // <-- ======================= DATE AND TIME ======================= -->
    dateAndTime() {
        let date = new Date()
        let days = [
            "Sun", "Mon", "Tue",
            "Wed", "Thu", "Fri", "Sat"
        ]
        let day = date.getDate()
        let dayChar = days[date.getDay()]
        let months = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];
        let month = months[date.getMonth()];
        let hours = date.getHours()
        let period = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours < 10 ? "0" + hours : hours;
        let minutes = date.getMinutes()
        minutes = minutes < 10 ? "0" + minutes : minutes;
        this.currentDateTime.innerHTML = `${dayChar}, ${month} ${day}, ${hours}:${minutes} ${period}`
    }

    // <-- ======================= SIDEBAR ======================= -->
    navigation() {
        const main = document.getElementById("main-content")
        const sidebarNav = document.querySelector(".sidebar-nav")
        const views = main.querySelectorAll(".view")
        const title = document.getElementById("page-title")
        const subTitle = document.getElementById("page-subtitle")

        sidebarNav.addEventListener("click", (e) => {
            e.preventDefault()
            const clickedbutton = e.target.closest(".nav-item");
            const targetedSection = clickedbutton.getAttribute("data-view")
            sidebarNav.querySelector(".nav-item.active")?.classList.remove("active")
            clickedbutton.classList.add("active")
            for (const view of views) {
                if (view.id == targetedSection + "-view") {
                    view.classList.add("active")
                }
                else {
                    view.classList.remove("active")
                }
            }
            title.textContent = clickedbutton.querySelector("span").textContent
            switch (title.textContent) {

                case "Dashboard":
                    subTitle.textContent = "Welcome back! Ready to plan your next adventure?";
                    break;

                case "Holidays":
                    subTitle.textContent = "Explore public holidays around the world";
                    break;

                case "Events":
                    subTitle.textContent = "Find concerts, sports, and entertainment";
                    break;

                case "Weather":
                    subTitle.textContent = "Check forecasts for any destination";
                    break;

                case "Long Weekends":
                    subTitle.textContent = "Find the perfect mini-trip opportunities";
                    break;
                case "Currency":
                    subTitle.textContent = "Convert currencies with live exchange rates";
                    break;
                case "Sun Times":
                    subTitle.textContent = "Check sunrise and sunset times worldwide";
                    break;
                case "My Plans":
                    subTitle.textContent = "Your saved holidays and events";
                    break;
            }

        })
    }

    // <-- ==================== CHOOSING DESTINATION  ==================== -->
    async selectYourDestination() {
        let countries = await fetch("https://date.nager.at/api/v3/AvailableCountries")
        countries = await countries.json()
        this.availableCountries.innerHTML = countries.length;
        this.clearSelection()

        for (const country of countries) {
            let option = document.createElement("option")
            option.value = country.countryCode
            option.textContent = country.name
            this.selectCountry.append(option)
        }
        let buttonExplore = document.getElementById("global-search-btn")
        buttonExplore.addEventListener("click", async (e) => {
            e.preventDefault()
            this.selectedCountryCode = this.selectCountry.value
            for (const country of countries) {
                if (this.selectCountry.value == country.countryCode) {
                    this.selectedCountryName = country.name
                }
            }
            this.selectedYear = this.globalYear.value
            // let countryDetails = await fetch(`https://openholidaysapi.org/countries/${this.selectedCountryCode}`)
            // countryDetails = await countryDetails.json()
            // The provided API link for country details does not work.

            this.countryFlag.src = `https://flagcdn.com/w40/${this.selectCountry.value.toLowerCase()}.png`
            this.selectCountryName.textContent = this.selectedCountryName
            // There is no provided API link for the country's city.
            // The provided API link for Country Information does not work.


            this.holidays()
            this.events()
            this.weather()
            this.longWeekends()
        })
        this.clearSelectionBtn.addEventListener("click", (e) => {
            this.clearSelection()
        })
    }

    // <-- ==================== COUNTRY INFORMATION  ==================== -->
    async countryInformation() {
        // let countryInformation = await fetch(`https://restcountries.com/v3.1/alpha/EG`)
        // This API version has been deprecated. Please visit the https://restcountries.com/docs/legacy-api-deprecation to migrate to our new version (v5).
        // let countryInformation = await fetch(`https://restcountries.com/v5/alpha/EG`)
        // This API version has been deprecated. Please visit the https://restcountries.com/docs/legacy-api-deprecation to migrate to our new version (v5).
    }

    // <-- ==================== HOLIDAYS VIEW  ==================== -->
    async holidays() {
        this.holidaysContent.innerHTML = this.savedholidaysContent
        let holidays = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${this.selectedYear}/${this.selectedCountryCode}`)
        holidays = await holidays.json()
        this.holidaysThisYear.textContent = holidays.length

        let card = document.getElementById("holiday-card-template")

        for (const holiday of holidays) {
            let savedCard = card.content.cloneNode(true)
            let day = savedCard.querySelector(".day")
            let month = savedCard.querySelector(".month")
            let holidayLocalName = savedCard.querySelector(".local-name")
            let holidayName = savedCard.querySelector(".holiday-name")
            let dayChar = savedCard.querySelector(".holiday-day-badge")
            let type = savedCard.querySelector(".holiday-type-badge")
            let holidayDate = new Date(holiday.date)
            let holidayDay = holidayDate.getDate()
            let holidayDayName = holidayDate.toLocaleString('en-US', { weekday: 'long' })
            let holidayMonth = holidayDate.toLocaleString('en-US', { month: 'short' })
            day.textContent = holidayDay
            month.textContent = holidayMonth
            dayChar.textContent = holidayDayName
            holidayLocalName.textContent = holiday.localName
            holidayName.textContent = holiday.name
            type.textContent = holiday.types[0]

            let currentCard = savedCard.querySelector(".holiday-card")
            let btnSave = savedCard.querySelector(".holiday-action-btn")
            btnSave.addEventListener("click", (e) => {
                let isAlreadySaved = this.savedHolidays.some(function (item) {
                    if (item.jsonData.name === holiday.name && item.jsonData.date === holiday.date) {
                        return true;
                    } else {
                        return false;
                    }
                });
                if (isAlreadySaved === true) {
                    return;
                }
                let data = {
                    jsonData: holiday
                }
                this.savedHolidays.push(data)
                this.savedPlans.textContent = this.savedWeekends.length + this.savedHolidays.length
                localStorage.setItem("savedHolidays", JSON.stringify(this.savedHolidays))

                document.getElementById("filter-all-count").textContent = this.savedWeekends.length + this.savedHolidays.length;
                document.getElementById("filter-holiday-count").textContent = this.savedHolidays.length;
                document.getElementById("filter-lw-count").textContent = this.savedWeekends.length;
                this.myPlans()
            })

            this.holidaysContent.append(savedCard)
            console.log(savedCard)
        }

    }

    // <-- ==================== EVENTS VIEW  ==================== -->
    async events() {
        this.eventsContent.innerHTML = this.savedEventsContent
        // let events = await fetch("https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=New York&countryCode=US&size=20")
        // There is no provided API link for the country's city.
    }

    // <-- ==================== WEATHER VIEW - ==================== -->
    async weather() {
        try {
            this.weatherContent.innerHTML = this.savedWeatherContent
            let destinationCoordinates = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(this.selectedCountryName)}&count=1&language=en&format=json`);
            destinationCoordinates = await destinationCoordinates.json();

            let latitude = destinationCoordinates.results[0].latitude;
            let longitude = destinationCoordinates.results[0].longitude;

            let weatherDetails = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`);
            weatherDetails = await weatherDetails.json();
            console.log(weatherDetails);

            let capitalCityNames = document.querySelectorAll("#capital-city-name");
            capitalCityNames.forEach(el => el.textContent = this.selectedCountryName);

            let temperatureValue = document.querySelector(".temp-value");
            let weatherCondition = document.querySelector(".weather-condition");
            let weatherFeels = document.querySelector(".weather-feels");
            let highestTemperature = document.querySelector(".high");
            let lowestTemperature = document.querySelector(".low");

            const current = weatherDetails.current;
            const currentUnits = weatherDetails.current_units;

            if (current) {
                if (temperatureValue) temperatureValue.innerText = current.temperature_2m;
                if (weatherFeels) weatherFeels.innerText = `Feels like ${current.apparent_temperature}${currentUnits.apparent_temperature || '°C'}`;
                if (weatherCondition) weatherCondition.innerText = `Code: ${current.weather_code}`;

                let detailCards = document.querySelectorAll(".weather-detail-card");
                if (detailCards.length >= 4) {
                    detailCards[0].querySelector(".detail-value").innerText = `${current.relative_humidity_2m}${currentUnits.relative_humidity_2m || '%'}`;
                    detailCards[1].querySelector(".detail-value").innerText = `${current.wind_speed_10m} ${currentUnits.wind_speed_10m || 'km/h'}`;
                    detailCards[2].querySelector(".detail-value").innerText = current.uv_index;
                    detailCards[3].querySelector(".detail-value").innerText = `${current.precipitation_probability || 0}%`;
                }
            }

            const daily = weatherDetails.daily;
            if (daily && daily.time) {
                if (highestTemperature) highestTemperature.innerHTML = `<i class="fa-solid fa-arrow-up"></i> ${daily.temperature_2m_max[0]}°`;
                if (lowestTemperature) lowestTemperature.innerHTML = `<i class="fa-solid fa-arrow-down"></i> ${daily.temperature_2m_min[0]}°`;

                const forecastContainer = document.querySelector('.forecast-list');

                if (forecastContainer) {
                    forecastContainer.innerHTML = '';

                    daily.time.forEach((day, index) => {
                        const maxTemp = daily.temperature_2m_max[index];
                        const minTemp = daily.temperature_2m_min[index];
                        const rainProb = daily.precipitation_probability_max[index];
                        const wmoCode = daily.weather_code[index];

                        let dateObj = new Date(day);
                        let dayName = index === 0 ? "Today" : dateObj.toLocaleString('en-US', { weekday: 'short' });
                        let dayDate = dateObj.getDate() + " " + dateObj.toLocaleString('en-US', { month: 'short' });

                        const dayElement = document.createElement('div');
                        dayElement.className = `forecast-day ${index === 0 ? 'today' : ''}`;
                        dayElement.innerHTML = `
                        <div class="forecast-day-name">
                            <span class="day-label">${dayName}</span>
                            <span class="day-date">${dayDate}</span>
                        </div>
                        <div class="forecast-icon">${wmoCode}</div>
                        <div class="forecast-temps">
                            <span class="temp-max">${maxTemp}°</span>
                            <span class="temp-min">${minTemp}°</span>
                        </div>
                        <div class="forecast-precip">
                            ${rainProb > 0 ? `<i class="fa-solid fa-droplet"></i><span>${rainProb}%</span>` : ''}
                        </div>
                    `;
                        forecastContainer.appendChild(dayElement);
                    });
                }
            }

        } catch (error) {
            console.error(error);
        }
    }

    // <-- ==================== LONG WEEKENDS VIEW  ==================== -->
    async longWeekends() {
        this.longWeekendsContainer.innerHTML = this.savedlongWeekends
        let weekends = await fetch(`https://date.nager.at/api/v3/LongWeekend/${this.selectedYear}/${this.selectedCountryCode}`)
        weekends = await weekends.json()
        let container = document.getElementById("lw-content")
        let element = document.querySelector(".weekend-card-template")
        let counter = 1;
        for (const weekend of weekends) {
            let savedElement = element.content.cloneNode(true)
            let numberOfWEDays = savedElement.getElementById("numberOfWEDays")
            let numberOfWE = savedElement.getElementById("num-of-weekend")
            let weekendDate = savedElement.querySelector(".lw-dates")
            let ifDaysOffNeeded = savedElement.querySelector(".lw-info-box")
            numberOfWEDays.textContent = weekend.dayCount
            numberOfWE.innerHTML = counter++;
            weekendDate.textContent = weekend.startDate
            ifDaysOffNeeded.innerHTML = weekend.needBridgeDay ? `<i class="fa-solid fa-info-circle"></i> Requires taking a bridge day off.` : `<i class="fa-solid fa-check-circle"></i> No extra days off needed!`

            let currentCard = savedElement.querySelector(".lw-card")
            let btnSave = savedElement.getElementById("save-weekend")
            btnSave.addEventListener("click", (e) => {
                let isAlreadySaved = this.savedWeekends.some(function (item) {
                    return item.jsonData.startDate === weekend.startDate;
                });

                if (isAlreadySaved === true) {
                    return;
                }
                let data = {
                    jsonData: weekend
                }
                this.savedWeekends.push(data)
                this.savedPlans.textContent = this.savedWeekends.length + this.savedHolidays.length
                localStorage.setItem("savedWeekends", JSON.stringify(this.savedWeekends))

                document.getElementById("filter-all-count").textContent = this.savedWeekends.length + this.savedHolidays.length;
                document.getElementById("filter-holiday-count").textContent = this.savedHolidays.length;
                document.getElementById("filter-lw-count").textContent = this.savedWeekends.length;
                this.myPlans()
            })

            container.appendChild(savedElement)
        }
    }

    //  <-- ==================== START Exploring ==================== -->
    startExploring() {
        this.planedContainer.addEventListener("click", (e) => {
            e.preventDefault()
            if (e.target.closest("#start-exploring-btn")) {
                document.querySelector('.sidebar-nav [data-view="dashboard"]').click();
            }
        })
    }

    //  <-- ==================== CLEAR SELECTION ==================== -->
    clearSelection() {
        this.selectedCountryCode = ""
        this.selectedCountryName = ""
        this.selectedYear = ""
        this.countryFlag.src = "./src/images/white.png"
        this.countryFlag.alt = ""
        this.selectCountryName.textContent = ""
        this.holidaysContent.innerHTML = ""
        this.eventsContent.innerHTML = ""
        this.weatherContent.innerHTML = ""
        this.holidaysThisYear.textContent = "0"
        this.longWeekendsContainer.innerHTML = ""
    }

    // < ==================== CURRENCY CONVERTER VIEW  ==================== -->
    async CurrencyConverter() {
        let currency = document.querySelector("#currency-view")
        let amount = currency.querySelector(".currency-amount-input")
        let from = currency.querySelector(".currency-from")
        let to = currency.querySelector(".currency-to")
        let swap = currency.querySelector(".currency-swap-btn")

        let convert = currency.querySelector("#convert-btn")
        let amountFrom = currency.querySelector(".amount-from")
        let amountFromCode = currency.querySelector(".amount-from-code")
        let amountTo = currency.querySelector(".amount-to")
        let amountToCode = currency.querySelector(".amount-to-code")
        let amountToUnitValue = currency.querySelector(".amount-to-unit-value")
        let date = currency.querySelector(".date")
        date.textContent = this.currentDateTime.innerHTML
        let euro = currency.querySelector(".euro-rate")
        let GBP = currency.querySelector(".GBP-rate")
        let EGP = currency.querySelector(".EGP-rate")
        let AED = currency.querySelector(".AED-rate")
        let SAR = currency.querySelector(".SAR-rate")
        let JPY = currency.querySelector(".JPY-rate")
        let CAD = currency.querySelector(".CAD-rate")
        let INR = currency.querySelector(".INR-rate")
        from.innerHTML = "";
        to.innerHTML = "";
        const currencyNames = {
            "USD": "Dollar",
            "AED": "Dirham",
            "AFN": "Afghani",
            "ALL": "Lek",
            "AMD": "Dram",
            "ANG": "Guilder",
            "AOA": "Kwanza",
            "ARS": "Peso",
            "AUD": "Dollar",
            "AWG": "Florin",
            "AZN": "Manat",
            "BAM": "Convertible Mark",
            "BBD": "Dollar",
            "BDT": "Taka",
            "BGN": "Lev",
            "BHD": "Dinar",
            "BIF": "Franc",
            "BMD": "Dollar",
            "BND": "Dollar",
            "BOB": "Boliviano",
            "BRL": "Real",
            "BSD": "Dollar",
            "BTN": "Ngultrum",
            "BWP": "Pula",
            "BYN": "Ruble",
            "BZD": "Dollar",
            "CAD": "Dollar",
            "CDF": "Franc",
            "CHF": "Franc",
            "CLF": "Unit of Account (UF)",
            "CLP": "Peso",
            "CNH": "Yuan (Offshore)",
            "CNY": "Yuan",
            "COP": "Peso",
            "CRC": "Colón",
            "CUP": "Peso",
            "CVE": "Escudo",
            "CZK": "Koruna",
            "DJF": "Franc",
            "DKK": "Krone",
            "DOP": "Peso",
            "DZD": "Dinar",
            "EGP": "Pound",
            "ERN": "Nakfa",
            "ETB": "Birr",
            "EUR": "Euro",
            "FJD": "Dollar",
            "FKP": "Pound",
            "FOK": "Króna",
            "GBP": "Pound",
            "GEL": "Lari",
            "GGP": "Pound",
            "GHS": "Cedi",
            "GIP": "Pound",
            "GMD": "Dalasi",
            "GNF": "Franc",
            "GTQ": "Quetzal",
            "GYD": "Dollar",
            "HKD": "Dollar",
            "HNL": "Lempira",
            "HRK": "Kuna",
            "HTG": "Gourde",
            "HUF": "Forint",
            "IDR": "Rupiah",
            "ILS": "New Shekel",
            "IMP": "Pound",
            "INR": "Rupee",
            "IQD": "Dinar",
            "IRR": "Rial",
            "ISK": "Króna",
            "JEP": "Pound",
            "JMD": "Dollar",
            "JOD": "Dinar",
            "JPY": "Yen",
            "KES": "Shilling",
            "KGS": "Som",
            "KHR": "Riel",
            "KID": "Dollar",
            "KMF": "Franc",
            "KRW": "Won",
            "KWD": "Dinar",
            "KYD": "Dollar",
            "KZT": "Tenge",
            "LAK": "Kip",
            "LBP": "Pound",
            "LKR": "Rupee",
            "LRD": "Dollar",
            "LSL": "Loti",
            "LYD": "Dinar",
            "MAD": "Dirham",
            "MDL": "Leu",
            "MGA": "Ariary",
            "MKD": "Denar",
            "MMK": "Kyat",
            "MNT": "Tughrik",
            "MOP": "Pataca",
            "MRU": "Ouguiya",
            "MUR": "Rupee",
            "MVR": "Rufiyaa",
            "MWK": "Kwacha",
            "MXN": "Peso",
            "MYR": "Ringgit",
            "MZN": "Metical",
            "NAD": "Dollar",
            "NGN": "Naira",
            "NIO": "Córdoba",
            "NOK": "Krone",
            "NPR": "Rupee",
            "NZD": "Dollar",
            "OMR": "Rial",
            "PAB": "Balboa",
            "PEN": "Sol",
            "PGK": "Kina",
            "PHP": "Peso",
            "PKR": "Rupee",
            "PLN": "Złoty",
            "PYG": "Guaraní",
            "QAR": "Riyal",
            "RON": "Leu",
            "RSD": "Dinar",
            "RUB": "Ruble",
            "RWF": "Franc",
            "SAR": "Riyal",
            "SBD": "Dollar",
            "SCR": "Rupee",
            "SDG": "Pound",
            "SEK": "Krona",
            "SGD": "Dollar",
            "SHP": "Pound",
            "SLE": "Leone (New)",
            "SLL": "Leone (Old)",
            "SOS": "Shilling",
            "SRD": "Dollar",
            "SSP": "Pound",
            "STN": "Dobra",
            "SYP": "Pound",
            "SZL": "Lilangeni",
            "THB": "Baht",
            "TJS": "Somoni",
            "TMT": "Manat",
            "TND": "Dinar",
            "TOP": "Paʻanga",
            "TRY": "Lira",
            "TTD": "Dollar",
            "TVD": "Dollar",
            "TWD": "New Dollar",
            "TZS": "Shilling",
            "UAH": "Hryvnia",
            "UGX": "Shilling",
            "UYU": "Peso",
            "UZS": "Som",
            "VES": "Bolívar Soberano",
            "VND": "Đồng",
            "VUV": "Vatu",
            "WST": "Tālā",
            "XAF": "CFA Franc",
            "XCD": "Dollar",
            "XCG": "Guilder",
            "XDR": "Special Drawing Rights",
            "XOF": "CFA Franc",
            "XPF": "CFP Franc",
            "YER": "Rial",
            "ZAR": "Rand",
            "ZMW": "Kwacha",
            "ZWG": "Gold",
            "ZWL": "Dollar"
        };

        let currencies = await fetch("https://open.er-api.com/v6/latest/USD")
        currencies = await currencies.json()
        let arrayCurrencies = Object.entries(currencies.rates)
        
        for (const [currency , value] of arrayCurrencies) {
            if(currency == "EGP"){
                amountToUnitValue.textContent = value.toFixed(2)
            }
            if(currency == "EUR"){
                euro.textContent = value.toFixed(4)
            }
            if(currency == "GBP"){
                GBP.textContent = value.toFixed(4)
            }
            if(currency == "EGP"){
                EGP.textContent = value.toFixed(4)
            }
            if(currency == "AED"){
                AED.textContent = value.toFixed(4)
            }
            if(currency == "SAR"){
                SAR.textContent = value.toFixed(4)
            }
            if(currency == "JPY"){
                JPY.textContent = value.toFixed(4)
            }
            if(currency == "CAD"){
                CAD.textContent = value.toFixed(4)
            }
            if(currency == "INR"){
                INR.textContent = value.toFixed(4)
            }

        }

        for (const [currency, value] of arrayCurrencies) {
            let optionFrom = document.createElement("option")
            let optionTo = document.createElement("option")
            optionFrom.value = currency
            optionFrom.innerHTML = currency + " - " + currencyNames[currency];
            from.append(optionFrom)
            optionTo.value = currency
            optionTo.innerHTML = currency + " - " + currencyNames[currency];
            to.append(optionTo)
        }
        swap.addEventListener("click", (e) => {
            e.preventDefault()
            let temporary = from.value;
            from.value = to.value;
            to.value = temporary;
        })
        convert.addEventListener("click", (e) => {
            e.preventDefault()
            amountFrom.textContent = amount.value
            amountFromCode.textContent = from.value
            amountToCode.textContent = to.value
            let firstPrice
            let secondPrice
            let thirdPrice
            for (const [currency, value] of arrayCurrencies) {
                if (currency == from.value) {
                    firstPrice = value
                }
                if (currency == to.value) {
                    secondPrice = value
                }
                if (currency == "EGP") {
                    thirdPrice = value
                }
            }
            amountTo.textContent = ((secondPrice / firstPrice) * amount.value).toFixed(2)
        })
    }

}


















let wanderlust = new Wanderlust()
