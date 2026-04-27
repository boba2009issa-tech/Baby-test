let container = document.getElementById("container");
let display = document.querySelector(".display");

container.addEventListener("click",e => {
    if (e.target.nodeName == "BUTTON"){
        switch (e.target.textContent){
            case "C":
                clear();
            break;
            case "DEL":
                DEL();
            break;
            case "=":
                evaluate();
            break;
            default:
                input(e.target.textContent);
        }
    }
});
function evaluate(){
    try{
        let calc = eval(display.textContent);
        display.textContent= calc;
    }catch(error){
        display.textContent="MATH ERROR";
    }
}
function DEL(){
    let current = display.textContent;
    display.textContent = current.substring(0,current.length - 1);
}
function clear(){
    display.textContent= "";
}
function input(value){
    display.textContent = display.textContent + value;
}