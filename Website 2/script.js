function addTask(){

  const taskInput = document.getElementById("taskInput");
  const noteInput = document.getElementById("noteInput");

  const taskText = taskInput.value;
  const noteText = noteInput.value;

  if(taskText === ""){
    alert("Task tidak boleh kosong!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <div class="task-top">
      <span class="task-text">${taskText}</span>

      <div class="actions">
        <button class="btn check-btn">✔</button>
        <button class="btn delete-btn">X</button>
      </div>
    </div>

    <div class="note">${noteText}</div>
  `;

  // tombol centang (completed)
  li.querySelector(".check-btn").addEventListener("click", function(){
    li.querySelector(".task-text").classList.toggle("done");
  });

  // tombol delete
  li.querySelector(".delete-btn").addEventListener("click", function(){
    li.remove();
  });

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
  noteInput.value = "";
}