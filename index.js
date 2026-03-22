//document.getElementById("count").innerText = 5


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

let count = 0



function increment(){

	count += 1
	countEl.textContent = count
}


function save(){
	let separator = count + " - " 
	saveEl.textContent += separator
	count = 0
	countEl.textContent = 0
}

