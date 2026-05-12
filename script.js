async function addTask(e) {

  e.preventDefault();

  let task = document.getElementById("task").value.trim();

  let date = document.getElementById("date").value;

  if (task === "" || date === "") {
    alert("Please fill all fields");
    return;
  }

  let obj = {
    task: task,
    date: date
  }

  await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(obj)
  });

  document.getElementById("task").value = "";
  document.getElementById("date").value = "";

  getData();
}



async function getData() {

  let response = await fetch("http://localhost:3000/tasks");

  let data = await response.json();

  let ref = document.getElementById("ref");

  let table = `

    <table class="table">

    <tr>
        <td><b>Task</b></td>
        <td><b>Date</b></td>
       
    </tr>

    `;

  data.map((x) => {

    table += `

        <tr>

        <td>${x.task}</td>

      <td>${x.date.split("-").reverse().join("-")}</td>

        <td>
        <button class="btn edit"
        onclick="editTask('${x.id}')">
        Edit
        </button>
        </td>

        <td>
        <button class="btn delete"
        onclick="deleteTask('${x.id}')">
        Delete
        </button>
        </td>

        </tr>

        `;
  });

  table += `</table>`;

  ref.innerHTML = table;
}



async function deleteTask(id) {

  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "DELETE"
  });

  getData();
}



async function editTask(id) {

  let newTask = prompt("Enter new task");

  let newDate = prompt("Enter new date");

  if (newTask === "" || newDate === "") {
    alert("Fields cannot be empty");
    return;
  }

  let obj = {
    task: newTask,
    date: newDate
  }

  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(obj)
  });

  getData();
}


getData();