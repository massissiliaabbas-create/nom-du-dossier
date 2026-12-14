let btn = document.querySelector("#monButton")
let counter = document.querySelector("#counter")
let ctn = 0 
function increment(){
    ctn++
    counter.textContent = ctn
    
}

btn.addEventListener("click", increment);
