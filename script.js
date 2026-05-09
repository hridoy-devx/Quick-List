let input = document.getElementById("input")
let btn = document.getElementById("btn")
let ListContainer = document.querySelector(".ListContainer")



btn.addEventListener("click", () => {
  let list = document.createElement("li");
  list.innerHTML = input.value;
  ListContainer.appendChild(list);
  let span = document.createElement("span");

    span.innerHTML = " X ";  
    span.onclick = () => list.remove(); 
    list.appendChild(span);
    input.value = "";
    
});