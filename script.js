const button = document.getElementById('stop-btn')

function showTime()
{
    const currentTime = new Date();
    const time =`${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`
    document.getElementById("time").innerText = time;
}

//setTimeout(() => console.log("hi"), 5000); //ond sari hi anta console alli display ath after 5 seconds
//setInterval(() => console.log("hi"), 5000); //every 5 seconds ig ond sari hi anta console al display ath

let interval = setInterval(showTime, 1000); //1000 means 1 seconds

button.addEventListener("click", () =>{
    clearInterval(interval)
})