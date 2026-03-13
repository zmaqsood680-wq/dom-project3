// const list = document.getElementById("list");
// let items = Array.from(document.querySelectorAll(".item"));
// let dragItem = null;

// const originalNames = [
//   "Bernard Arnault",
//   "Mark Zuckerberg",
//   "Elon Musk",
//   "Sergey Brin",
//   "Jeff Bezos",
//   "Rob Walton",
//   "Larry Page",
//   "Larry Ellison",
//   "Warren Buffett",
//   "Jensen Huang"
// ];

// // Shuffle names on page load
// function shuffle(array){
//   let currentIndex = array.length, randomIndex;
//   while(currentIndex != 0){
//     randomIndex = Math.floor(Math.random()*currentIndex);
//     currentIndex--;
//     [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
//   }
//   return array;
// }

// window.addEventListener("load", ()=>{
//   const randomized = shuffle([...originalNames]);
//   items.forEach((item,index)=>{
//     item.querySelector(".name").innerText = randomized[index];
//     item.querySelector(".number").innerText = index+1;
//     item.style.background = "white";
//     item.querySelector(".name").style.color = "";
//   });
// });

// // Drag & Drop events
// items.forEach(item=>{
//   item.addEventListener("dragstart", dragStart);
//   item.addEventListener("dragover", dragOver);
//   item.addEventListener("dragleave", dragLeave);
//   item.addEventListener("drop", dropItem);
//   item.addEventListener("dragend", dragEnd);
// });

// function dragStart(){
//   dragItem = this;
//   this.classList.add("dragging");
// }

// function dragOver(e){
//   e.preventDefault();
//   this.classList.add("hovered");
// }

// function dragLeave(){
//   this.classList.remove("hovered");
// }

// function dropItem(){
//   if(dragItem !== this){
//     // Swap names and numbers
//     let dragName = dragItem.querySelector(".name").innerText;
//     let dragNumber = dragItem.querySelector(".number").innerText;

//     let dropName = this.querySelector(".name").innerText;
//     let dropNumber = this.querySelector(".number").innerText;

//     dragItem.querySelector(".name").innerText = dropName;
//     dragItem.querySelector(".number").innerText = dropNumber;

//     this.querySelector(".name").innerText = dragName;
//     this.querySelector(".number").innerText = dragNumber;
//   }
//   resetColors();
// }

// function dragEnd(){
//   dragItem.classList.remove("dragging");
//   items.forEach(item=> item.classList.remove("hovered"));
// }

// function resetColors(){
//   items.forEach(item=>{
//     item.style.background = "white";
//   });
// }

// function checkOrder(){
//   items.forEach((item,index)=>{
//     let name = item.querySelector(".name").innerText;
//     if(name === originalNames[index]){
//       item.querySelector(".name").style.color = "green";
//     } else{
//       item.querySelector(".name").style.color = "red";
//     }
//   });
// }













const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check")

const richestPeople =[
  "Elon Musk",
  "Bernard Arnault",
  "Jeff Bezos",
  "Larry Ellison",
  "Mark Zuckerberg",
  "Bill Gates",
  "Warren Buffett",
  "Larry Page",
  "Sergey Brin",
  "Steve Ballmer"
];

const listItems = [ ]
let dragStartIndex;

createList();

function createList(){
    [...richestPeople]
    .map(a=>({value:a, sort :Math.random()}))
    .sort((a,b)=>a.sort - b.sort )
    .map((a)=> a.value)
    .forEach((person,index)=> {

    const listItem = document.createElement("li");
    listItem.classList.add('hover')
    listItem.setAttribute("data-index", index);

    listItem.innerHTML = `
    <span class="number">${index+1}</span>
    <div class="draggable" draggable="true">
        <p class="person-name">${person}</p>
        <i class="fa-solid fa-grip-lines"></i>
    </div>           
    `;

    listItems.push(listItem);
    draggable_list.appendChild(listItem);
    });

    addEventListner()
}

function dragStart(){
    dragStartIndex = +this.closest("li").getAttribute('data-index')
}

function dragEnter(){
    this.classList.add('over')
}

function dragLeave(){
    this.classList.remove('over')
}

function dragOver(e){
    e.preventDefault();
}

function dragDrop(){
    const dragEndIndex = +this.getAttribute('data-index')
    swapItems(dragStartIndex,dragEndIndex)
    this.classList.remove("over")
}
// 1. Is function ko swapItems ki jagah replace karein
function dragDrop() {
    const dragEndIndex = +this.getAttribute('data-index');
    
    // Swap ke bajaye ab hum 'Shift/Reorder' logic use karenge
    shiftItems(dragStartIndex, dragEndIndex);
    
    this.classList.remove("over");
}


function shiftItems(fromIndex, toIndex) {
    const itemToMove = listItems[fromIndex].querySelector(".draggable");
    const targetItem = listItems[toIndex].querySelector(".draggable");

   
    if (fromIndex > toIndex) {
        for (let i = fromIndex; i > toIndex; i--) {
            const currentDraggable = listItems[i-1].querySelector(".draggable");
            listItems[i].appendChild(currentDraggable);
        }
    } 
  
    else {
        for (let i = fromIndex; i < toIndex; i++) {
            const currentDraggable = listItems[i+1].querySelector(".draggable");
            listItems[i].appendChild(currentDraggable);
        }
    }

    
    listItems[toIndex].appendChild(itemToMove);

  
    listItems.forEach(item => item.classList.remove("right", "wrong"));
}
function swapItems (fromIndex,toIndex){

    const itemone = listItems[fromIndex].querySelector(".draggable");
    const itemtwo = listItems[toIndex].querySelector(".draggable");

    listItems[fromIndex].appendChild(itemtwo);
    listItems[toIndex].appendChild(itemone);
}

function checkOrder(){

    listItems.forEach((listItem, index) => {

        const personname = listItem.querySelector(".draggable").innerText.trim();

        if (personname !== richestPeople[index]){
            listItem.classList.add("wrong")
        }
        else{
            listItem.classList.remove("wrong")
            listItem.classList.add("right")
        }

    })

}

function addEventListner(){

const draggables = document.querySelectorAll(".draggable")
const dragListItems = document.querySelectorAll("#draggable-list li")

draggables.forEach((draggable) => {
    draggable.addEventListener("dragstart",dragStart)
});

dragListItems.forEach(item => {
    item.addEventListener("dragover",dragOver);
    item.addEventListener("drop",dragDrop);
    item.addEventListener("dragenter",dragEnter);
    item.addEventListener("dragleave",dragLeave);
});

}

check.addEventListener("click", checkOrder)