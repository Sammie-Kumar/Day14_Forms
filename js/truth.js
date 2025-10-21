let fname = ""; 

function greet(){ 
    let greetParagraph = document.getElementById("greet");
    
    fname = document.getElementById("fname").value; 
    let lname = document.getElementById("lname").value;
    let age = document.getElementById("age").value;

    greetParagraph.innerHTML = "Greetings " + age + " year old " + fname +  " " + lname; 

}

function trivia1(){
    let triviaAnswer = document.getElementById("trivia1-answer");
    
    // get values from the form 
    let chocolateSelected = document.getElementById("chocolate").checked; 
    let tunaSelected = document.getElementById("tuna").checked; 
    let honeySelected = document.getElementById("honey").checked;

    
    // give result based off of what they selected 
    if (chocolateSelected) { 
        triviaAnswer.innerHTML = fname + ", you're wrong, sweet tooth maybe?"; 
    } 
    else if (tunaSelected){ 
        triviaAnswer.innerHTML = fname + ", you're wrong, cans don't make food last forever!"; 
    }
    else if (honeySelected){ 
        triviaAnswer.innerHTML = fname + ", good job! Honey really never spoils!";
    }
}


function trivia2(){ 
    let trivia2Answer = document.getElementById("trivia2-answer"); 

    //get values from the form 
    let contortionSelected = document.getElementById ("contortion").checked; 
    let petDogSelected = document.getElementById ("petDog").checked;
    let drumsSelected = document.getElementById ("drums"). checked;


    // give result based off of what they selected 
    if(contortionSelected) { 
        trivia2Answer.innerHTML = fname + " true, I used to be a contortionist"; 
    }
    else if (petDogSelected){
        trivia2Answer.innerHTML = fname + " false, I don't have a dog, but Coco is my grandma's"; 
    }
    else if (drumsSelected){ 
        trivia2Answer.innerHTML = fname + " true! I do play the drums";
    }
}