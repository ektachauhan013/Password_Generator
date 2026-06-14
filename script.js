const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()?/|-=_+.";

let allowedChars = "";
let active=0;
let password=[];
let strength="";
let final_password="password";

let isUppercaseOn=false;
let isLowercaseOn=true;
let isNumbersOn=false;
let isSymbolsOn=false;

const slider = document.getElementById('slider');
const lengthDisplay = document.getElementById('length');
let randomNumberList = [];

const button = document.getElementById("generate");
const strengthDisplay=document.getElementById("strength");
const s_box_1=document.getElementById("s_box_1");
const s_box_2=document.getElementById("s_box_2");
const s_box_3=document.getElementById("s_box_3");
const s_box_4=document.getElementById("s_box_4");
const zero_active=document.querySelector(".zero_active");
const no_password=document.querySelector(".no_password");
const copy=document.getElementById("copy");


function updateActiveStates(){
    allowedChars="";
    active=0;

    if (isUppercaseOn){
        allowedChars += upperCase;
        active+=1;
    }
    if (isLowercaseOn){
        allowedChars += lowerCase;
        active+=1;
    }
    if (isNumbersOn){
        allowedChars += numbers;
        active+=1;
    }
    if (isSymbolsOn){
        allowedChars += symbols;
        active+=1;
    }

    console.log("Active States : ",active);
    console.log("Allowed Characters : ",allowedChars);

    generateNumbers()
}


function generateNumbers() {
    let length = parseInt(slider.value);
    lengthDisplay.textContent = length;
    
    randomNumberList = [];
    let remaining = length - active;

    for (let i = 0; i < remaining; i++){
        randomNumberList.push(Math.floor(Math.random() * allowedChars.length));
    }
    console.log("Length : ",length);
}

function strengthDetector(){
    updateActiveStates();
    let length=parseInt(slider.value);

    if (((length>=4 && length<=7) && (active==1||active==2)) || active==1){
        strength="Weak";
    }
    else if(((length>=4 && length<=7)&&(active==3||active==4)) || ((length>=8 && length<=11) && (active==2))){
        strength="Good";
    }
    else if(((length>=8 && length<=11) && (active==3||active==4)) || ((length>=12) && (active==2))){
        strength="Strong";
    }
    else if(((length>=12) && (active==3 ||active==4))){
        strength="Excellent";
    }

    strengthDisplay.textContent=strength;

    if (strength=="Weak"){
        s_box_1.style.backgroundColor="red";
        s_box_2.style.backgroundColor="rgb(225, 222, 222)";
        s_box_3.style.backgroundColor="rgb(225, 222, 222)";
        s_box_4.style.backgroundColor="rgb(225, 222, 222)";
    }
    else if (strength=="Good"){
        s_box_1.style.backgroundColor="#eeb919";
        s_box_2.style.backgroundColor="#eeb919";
        s_box_3.style.backgroundColor="rgb(225, 222, 222)";
        s_box_4.style.backgroundColor="rgb(225, 222, 222)";
    }
    else if (strength=="Strong"){
        s_box_1.style.backgroundColor="#1bb314";
        s_box_2.style.backgroundColor="#1bb314";
        s_box_3.style.backgroundColor="#1bb314";
        s_box_4.style.backgroundColor="rgb(225, 222, 222)";
    }
    else if(strength=="Excellent"){
        s_box_1.style.backgroundColor="#0f61cb";
        s_box_2.style.backgroundColor="#0f61cb";
        s_box_3.style.backgroundColor="#0f61cb";
        s_box_4.style.backgroundColor="#0f61cb";
    }
}

function warningDisplay(){
    zero_active.style.display = "none";
    no_password.style.display = "none";

    if (active==0){
        zero_active.style.display="flex";
    }
    else if (final_password==""){
        no_password.style.display="flex";
    }
}


function shuffle(array){
    array.sort(() => Math.random() - 0.5);
}
    
   
button.addEventListener('click',
        function(){
            if (active === 0) {
                warningDisplay();
                document.getElementById("pass").textContent = "";
                strengthDisplay.textContent = "";
                s_box_1.style.backgroundColor = "rgb(225, 222, 222)";
                s_box_2.style.backgroundColor = "rgb(225, 222, 222)";
                s_box_3.style.backgroundColor = "rgb(225, 222, 222)";
                s_box_4.style.backgroundColor = "rgb(225, 222, 222)";
                return
            }

            zero_active.style.display = "none";
            no_password.style.display = "none";

            let upper_index=Math.floor(Math.random()*upperCase.length);
            let lower_index=Math.floor(Math.random()*lowerCase.length);
            let number_index=Math.floor(Math.random()*numbers.length);
            let symbol_index=Math.floor(Math.random()*symbols.length);

            password=[];

            if (isUppercaseOn){
                password.push(upperCase[upper_index]);
            }
            if (isLowercaseOn){
                password.push(lowerCase[lower_index]);
            }
            if (isNumbersOn){
                password.push(numbers[number_index]);
            }
            if (isSymbolsOn){
                password.push(symbols[symbol_index]);
            }
            for (let j=0; j<randomNumberList.length; j++){
                if (randomNumberList.length>0){
                    password.push(allowedChars[randomNumberList[j]]);
                }    
            }
            console.log("Password Characters : ",password)
            shuffle(password);
            final_password = password.join("");
            console.log("Password : ",final_password)

            document.getElementById("pass").textContent=final_password;

            warningDisplay();
            strengthDetector();
        }
    )


const toggle_1=document.getElementById("toggle_1");
let current_rotation_1=180;

toggle_1.addEventListener('click',
    function(){
        if (current_rotation_1==180){
            current_rotation_1=0;
        }
        else{
            current_rotation_1=180;
        }
        this.style.transform=`rotateY(${current_rotation_1}deg)`;

        if (current_rotation_1==180){
            isUppercaseOn=false;
        }
        else{
            isUppercaseOn=true;
        }

        updateActiveStates();
        if(active > 0) zero_active.style.display = "none";
    })


const toggle_2=document.getElementById("toggle_2");
let current_rotation_2=0;

toggle_2.addEventListener('click',
    function(){
        if (current_rotation_2==180){
            current_rotation_2=0;
        }
        else{
            current_rotation_2=180;
        }
        this.style.transform=`rotateY(${current_rotation_2}deg)`;

        if (current_rotation_2==180){
            isLowercaseOn=false;
        }
        else{
            isLowercaseOn=true;
        }

        updateActiveStates();
        if(active > 0) zero_active.style.display = "none";
    })



const toggle_3=document.getElementById("toggle_3");
let current_rotation_3=180;

toggle_3.addEventListener('click',
    function(){
        if (current_rotation_3==180){
            current_rotation_3=0;
        }
        else{
            current_rotation_3=180;
        }
        this.style.transform=`rotateY(${current_rotation_3}deg)`;
        if (current_rotation_3==180){
            isNumbersOn=false;
        }
        else{
            isNumbersOn=true;
        }

        updateActiveStates();
        if(active > 0) zero_active.style.display = "none";
    })



const toggle_4=document.getElementById("toggle_4");
let current_rotation_4=180;

toggle_4.addEventListener('click',
    function(){
        if (current_rotation_4==180){
            current_rotation_4=0;
        }
        else{
            current_rotation_4=180;
        }
        this.style.transform=`rotateY(${current_rotation_4}deg)`;

        if (current_rotation_4==180){
            isSymbolsOn=false;
        }
        else{
            isSymbolsOn=true;
        }

        updateActiveStates();
        if(active > 0) zero_active.style.display = "none";
    })

if (copy) {
    copy.addEventListener('click', function() {
        if (final_password === "" || active === 0) {
            no_password.style.display = "flex";
        } else {
            no_password.style.display = "none";
            navigator.clipboard.writeText(final_password)
                .then(() => {
                    alert("Password copied to clipboard! 📋✨");
                })
                .catch(err => {
                    console.error("Copy operation failed: ", err);
                });
        }
    });
}


updateActiveStates();
slider.addEventListener('input', generateNumbers);


