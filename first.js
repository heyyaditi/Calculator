let display = this.document.getElementById('display');

function appendValue(value){
    display.value += value
}

function clearAll(){
    appendValue("AC")
    display.value= null; 
}


function calculate()
{
    try{
        display.value=eval(display.value);
    }
    catch{
        display.value="ERRORRR"
    }
}