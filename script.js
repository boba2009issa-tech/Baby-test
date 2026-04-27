let test = document.getElementById("test");
test.addEventListener("click",e => {
    if(e.target.nodeName == "BUTTON"){
        document.querySelector(' label[for="b1"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="b2"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="a3"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="a4"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="a5"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="b7"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="b8"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="b9"] ').style.backgroundColor= "green";
        document.querySelector(' label[for="b10"] ').style.backgroundColor= "green";
    }
});