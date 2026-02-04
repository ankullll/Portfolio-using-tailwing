
function time(){
    let dt= new Date();
let a = `${dt.getHours()%12} : ${dt.getMinutes()} `
let b = ` ${dt.getDate()} / ${dt.getMonth()+1} / ${dt.getFullYear()} [ ${dt.getHours()%12} : ${dt.getMinutes()} `
dt.getHours()%12 > 0? a+= 'PM': a+= "AM"
dt.getHours()%12 > 0? b+= 'PM ]': b+= "AM ]"

document.querySelector(".time").textContent = a
document.querySelector(".time2").textContent = b
}
setInterval(()=>{
    time()
},1000)
