function addTask() {
  let input = document.querySelector("input");
  let task = input.value;
  if (task === "") { 
    alert("Please enter a task!");
    return;
  }
  
  let li = document.createElement("li");
  li.textContent = task;
  
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete"; 
  
  deleteBtn.onclick = function() {
    li.remove();
  };
  
  li.appendChild(deleteBtn);
  
  document.querySelector("ul").appendChild(li);
  input.value = ""; 
}
