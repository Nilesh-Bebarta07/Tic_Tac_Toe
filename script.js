var c = 1
let box1 = document.getElementsByClassName("box1")
console.log(1%2)
    box1[0].addEventListener("click", () => {
if(c%2 == 1){
       box1[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box1[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box1[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box1[0].setAttribute("data--o","o")
           xwin()
     }
})
let box2 = document.getElementsByClassName("box2")
     box2[0].addEventListener("click", () => {
if(c%2 == 1){
       box2[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box2[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box2[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box2[0].setAttribute("data--o","o")
           xwin()
     }
})
let box3 = document.getElementsByClassName("box3")
     box3[0].addEventListener("click", () => {
if(c%2 == 1){
       box3[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box3[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box3[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box3[0].setAttribute("data--o","o")
           xwin()
     }
})
let box4 = document.getElementsByClassName("box4")
     box4[0].addEventListener("click", () => {
if(c%2 == 1){
       box4[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box4[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box4[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box4[0].setAttribute("data--o","o")
           xwin()
     }
})
let box5 = document.getElementsByClassName("box5")
     box5[0].addEventListener("click", () => {
if(c%2 == 1){
       box5[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box5[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box5[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box5[0].setAttribute("data--o","o")
           xwin()
     }
})
let box6 = document.getElementsByClassName("box6")
     box6[0].addEventListener("click", () => {
if(c%2 == 1){
       box6[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box6[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box6[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box6[0].setAttribute("data--o","o")
           xwin()
     }
})
let box7 = document.getElementsByClassName("box7")
     box7[0].addEventListener("click", () => {
if(c%2 == 1){
       box7[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box7[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box7[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box7[0].setAttribute("data--o","oi")
           xwin()
     }
})
let box8 = document.getElementsByClassName("box8")
     box8[0].addEventListener("click", () => {
if(c%2 == 1){
       box8[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box8[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box8[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box8[0].setAttribute("data--o","o")
           xwin()
     }
})
let box9 = document.getElementsByClassName("box9")
     box9[0].addEventListener("click", () => {
if(c%2 == 1){
       box9[0].innerHTML = '<img src="x.png" height="100px" ></img>'
       c++
       box9[0].setAttribute("data--x","x")
       xwin()
}
     else{
           box9[0].innerHTML = '<img src="o.png" height="100px" ></img>'
           c++
           box9[0].setAttribute("data--o","o")
           xwin()
     }
})








function xwin(){
    let e = document.getElementsByClassName("box")
    if(e[0].hasAttribute("data--x") && e[1].hasAttribute("data--x")&& e[2].hasAttribute("data--x") || e[3].hasAttribute("data--x") && e[4].hasAttribute("data--x")&& e[5].hasAttribute("data--x") || e[6].hasAttribute("data--x") && e[7].hasAttribute("data--x")&& e[8].hasAttribute("data--x") || e[0].hasAttribute("data--x") && e[3].hasAttribute("data--x")&& e[6].hasAttribute("data--x") ||
    e[1].hasAttribute("data--x") && e[4].hasAttribute("data--x")&& e[7].hasAttribute("data--x")||e[2].hasAttribute("data--x") && e[5].hasAttribute("data--x")&& e[8].hasAttribute("data--x")||e[0].hasAttribute("data--x") && e[4].hasAttribute("data--x")&& e[8].hasAttribute("data--x")||e[2].hasAttribute("data--x") && e[4].hasAttribute("data--x")&& e[6].hasAttribute("data--x")
    ){
        setTimeout(() =>{
            alert("X Win.")
            location.reload();
        },200)
    }
    else if(e[0].hasAttribute("data--o") && e[1].hasAttribute("data--o")&& e[2].hasAttribute("data--o") || e[3].hasAttribute("data--o") && e[4].hasAttribute("data--o")&& e[5].hasAttribute("data--o") || e[6].hasAttribute("data--o") && e[7].hasAttribute("data--o")&& e[8].hasAttribute("data--o") || e[0].hasAttribute("data--o") && e[3].hasAttribute("data--o")&& e[6].hasAttribute("data--o") ||
    e[1].hasAttribute("data--o") && e[4].hasAttribute("data--o")&& e[7].hasAttribute("data--o")||e[2].hasAttribute("data--o") && e[5].hasAttribute("data--o")&& e[8].hasAttribute("data--o")||e[0].hasAttribute("data--o") && e[4].hasAttribute("data--o")&& e[8].hasAttribute("data--o")||e[2].hasAttribute("data--o") && e[4].hasAttribute("data--o")&& e[6].hasAttribute("data--o"))
    {
        setTimeout(() =>{
            alert("O Win.")
            location.reload();
        },200)
    }
    else if(c == 10){
        setTimeout(() =>{
            alert("DRAW")
            location.reload();
        },200)
    }
}
    