let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let special = document.getElementById("special");
let genButton = document.getElementById("genButton");
// let copy = document.getElementsByClassName('inputBox');
let copyIcon = document.getElementById('copyIcon')


//Setting PW Length value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input', ()=> {
    sliderValue.textContent = inputSlider.value;
});

genButton.addEventListener('click', ()=>{
    passBox.value = generatePassword();
})


let upperChars = "ABCDEFGHIJKLMNOPQRSTUVYXYZ";
let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let allNumbers = "1234567890";
let allSpecial = "~!@#$%^&*";
//Function to generate the password
function generatePassword(){
    let genPassword = "";
    let allChars = "";

    allChars += lowercase.checked ? lowerChars : "";
    allChars += uppercase.checked ? upperChars : "";
    allChars += numbers.checked ? allNumbers : "";
    allChars += special.checked ? allSpecial : "";

    if(allChars == "" || allChars.length == 0){
        alert("No options selected");
        return genPassword;
    }

    let i = 1;
    while(i <= inputSlider.value){
        genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
        i++;
    }

    return genPassword;
}

copyIcon.addEventListener('click', ()=>{
    if(passBox.value != "" || passBox.value.length >=1){
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check";
        copyIcon.title = "Password Copied";

        setTimeout(()=>{
            copyIcon.innerHTML = "content_copy"
            copyIcon.title = "";
        }, 3000)
    } else {
        alert("Generate a password first!");
    }
})