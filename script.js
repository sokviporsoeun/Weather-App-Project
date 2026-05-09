// http://api.weatherapi.com/v1/current.json?key=ab5a456b1a7c40ea8fe44150251908&q=cambodia&aqi=no 

const temperatureField = document.querySelector('.temp');
const locationField = document.querySelector('.time-loc p');
const dateAndTimeField = document.querySelector('.time-loc span');
const conditionField = document.querySelector('.condition p');
const searchField = document.querySelector('.search-area');
const form = document.querySelector('form')

form.addEventListener('submit', searchForLocation)

let target = 'cambodia' // Default location

const fetchResult = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=ab5a456b1a7c40ea8fe44150251908&q=${targetLocation}&aqi=no`

    const res = await fetch(url)

    const data = await res.json()

    console.log(data)

    let locationName = data.location.name 
    let time = data.location.localtime
    let temp = data.current.temp_c
    let condition = data.current.condition.text

    updateUI(locationName, time, temp, condition)

}


function updateUI(locationName, time, temp, condition) {

    // let splitDate = time.split(' ')[0]

    // let splitTime = time.split(' ')[1]

    // time format: "YYYY-MM-DD HH:MM"
    let [splitDate, splitTime] = time.split(' ')

    // Create a Date object using the local time string
    let localDateObj = new Date(time.replace(' ', 'T'))

    let currentDate = getDayName(localDateObj.getDay())


    temperatureField.innerText = temp
    locationField.innerText = locationName
    dateAndTimeField.innerText = `${splitDate} ${currentDate} ${splitTime}`
    conditionField.innerText = condition


}

function searchForLocation(e){
    e.preventDefault()

    target = searchField.value

    fetchResult(target)
}

fetchResult(target)

function getDayName(number) {
    switch (number) {
        case 0:
             return 'Sunday'
        case 1:
             return 'Monday'
        case 2:
             return 'Tuesday'
        case 3:
             return 'Wednesday'
        case 4:
             return 'Thursday'
        case 5:
             return 'Friday'
        case 6: 
            return 'Saturday'
    }   
}   