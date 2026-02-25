var input = document.getElementById("input")
    var result = document.getElementById("result")
    var randomnumber= Math.floor(Math.random()*10)+1
    var score = document.getElementById("score")
    var totalscore =5
    console.log("Random number:" ,randomnumber)
   function check(){
    var guessnum = Number(input.value)
    if(randomnumber==guessnum){
        result.textContent="Right"
        result.style.color="rgb(138, 202, 223)"
        alert("YOU WON")
    }else{
        result.textContent="wrong"
        result.style.color = "rgb(211, 94, 111)"
        totalscore=totalscore-1
        score.textContent="Score:"+totalscore
    }
    if(totalscore==0){
        alert("YOU LOST")
        score.textContent="BETTER LUCK NEXT TIME"
    }
   }
