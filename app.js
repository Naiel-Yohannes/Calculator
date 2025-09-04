const result = document.querySelector(".result")

const buttons = document.querySelectorAll(".selected")

buttons.forEach(selected =>{
    selected.addEventListener("click", (e)=>{
        const clicked = e.target.innerText
        if(clicked === "="){
            try {
                result.value = eval(result.value);
            } catch (error) {
                result.value = "Error";
            }
        } else if(clicked === "C"){
            result.value = ""
        }else {
            result.value += clicked
        }
    })
})

