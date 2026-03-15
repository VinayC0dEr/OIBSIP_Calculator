/* THEME SWITCH */

const toggle = document.getElementById("toggle")

toggle.addEventListener("click",()=>{
document.body.classList.toggle("dark")
})



/* CALCULATOR LOGIC */

let expression=""

const result=document.getElementById("result")
const expDisplay=document.getElementById("expression")

const buttons=document.querySelectorAll(".buttons button")

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

let value=btn.innerText


if(value==="AC"){

expression=""
result.innerText="0"
expDisplay.innerText=""

}

else if(value==="⌫"){

    expression = expression.slice(0,-1)
    
    if(expression===""){
    result.innerText="0"
    }else{
    result.innerText=expression
    }
    
}


else if(value==="="){

try{

let exp=expression
.replace(/×/g,"*")
.replace(/÷/g,"/")

let calc=eval(exp)

result.innerText=calc
expDisplay.innerText=expression

expression=calc.toString()

}catch{

result.innerText="Error"
expression=""

}

}


/* SCIENTIFIC FUNCTIONS */


else if(value==="sin"){

let calc=Math.sin(parseFloat(expression))
result.innerText=calc
expDisplay.innerText="sin("+expression+")"
expression=calc.toString()

}

else if(value==="cos"){

let calc=Math.cos(parseFloat(expression))
result.innerText=calc
expDisplay.innerText="cos("+expression+")"
expression=calc.toString()

}

else if(value==="tan"){

let calc=Math.tan(parseFloat(expression))
result.innerText=calc
expDisplay.innerText="tan("+expression+")"
expression=calc.toString()

}

else if(value==="log"){

let calc=Math.log10(parseFloat(expression))
result.innerText=calc
expDisplay.innerText="log("+expression+")"
expression=calc.toString()

}

else if(value==="√"){

let calc=Math.sqrt(parseFloat(expression))
result.innerText=calc
expDisplay.innerText="√("+expression+")"
expression=calc.toString()

}

else if(value==="x²"){

let calc=Math.pow(parseFloat(expression),2)
result.innerText=calc
expDisplay.innerText=expression+"²"
expression=calc.toString()

}

else if(value==="π"){

expression+=Math.PI
result.innerText=expression

}


else{

expression+=value
result.innerText=expression

}

})

})