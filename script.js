var cTime=document.querySelector('#cTime')

setInterval(()=>{

let hr,min,sec,status
let dateobj=new Date()
hr=dateobj.getHours()
min=dateobj.getMinutes()
sec=dateobj.getSeconds()
status=hr<=12 ? "AM" : "PM"
hr=hr%12
hr=hr<10 ? `0${hr}` : hr
min=min<10? `0${min}` : min
sec=sec<10? `0${sec}` : sec

cTime.innerHTML = `${hr} : ${min} : ${sec} ${status}`
},1000)