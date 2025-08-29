// "use distrect"

let current = "red";

function changeLight(){
    document.getElementById("red").classList.remove("on");
    document.getElementById("yellow").classList.remove("on");
    document.getElementById("green").classList.remove("on");
    
    let msg ="";



if (current === "red"){
    document.getElementById("red").classList.add("on");
    msg = "توقف کنید";
    current = "yellow";
}
else if (current === "yellow"){
    document.getElementById("yellow").classList.add("on");
    msg ="آماده باشید";
    current = "green";
}
else{
    document.getElementById("green").classList.add("on");
    msg = "حرکت کنید";
    current = "red";
}

document.getElementById("message").innerText = msg;
}

changeLight();
setInterval(changeLight, 2000);