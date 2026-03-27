const display = document.querySelector(".display")

function appendValue(value){
    if(display.textContent === "0"){
        display.textContent = value
    }else{
        display.textContent = display.textContent + value
    }
}

function clearDisplay(){
    display.textContent = "0"
}

function deleteLast(){
    display.innerText = display.innerText.slice(0, -1) || "0"
}

function calculate(){
    let result = eval(display.textContent.replaceAll("%", "/100"))
    display.textContent = result
}

function plusMinusValue(){
    let value = display.textContent

    if(value[0] === "-"){
        display.textContent = value.slice(1)
    }else{
        display.textContent = "-" + value
    }
}

function square(){
    let value = display.innerText
    display.innerText = value * value
}

function kube(){
    let value = display.innerText
    display.innerText = value * value * value
}

document.addEventListener("keydown", function(e) {
    const key = e.key;

    if (!isNaN(key)) {
        appendValue(key);
    }

    else if (["+", "-", "*", "/", "%", "."].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
})

function factarial(){
    function faktorial(n) {
    if (n === 1) return 1;
    
    return n * faktorial(n - 1)
    }
}