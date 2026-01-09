const btn = document.getElementById("myBtn") 
let inp = document.getElementById("inp")
let form =document.getElementById("myFrm")

btn.addEventListener("click", function(){
    alert("Buton CLickedddd")
} )

inp.addEventListener("keyup", function (event) {
    alert("Key Released", event.key)
} )

form.addEventListener("submit", function(event){
    event.preventDefault();
    alert("Form Submitted")

})

inp.addEventListener("keyup", function(event) {
  console.log("Key:", event.key);       // 'a', 'Enter', etc.
  console.log("Code:", event.code);     // 'KeyA', 'Enter', etc.
});

  const list = document.getElementById("myList");

  list.addEventListener("click", function(event) {
    if(event.target.tagName === "LI") {
      alert("You clicked: " + event.target.textContent);
    }
  });

//  input.addEventListener("keyup", function(event) {
//     console.log("Key released:", event.key);
//   });


  const input = document.getElementById("itemInput");
  const addBtn = document.getElementById("addBtn");
  const list1 = document.getElementById("itemList");

  addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if( text) {
      const li = document.createElement("li");
      li.textContent = ("*")+ text;
      li.addEventListener("click", () => li.remove()); // remove on click
      list1.appendChild(li);
      input.value = "";
    }
  });