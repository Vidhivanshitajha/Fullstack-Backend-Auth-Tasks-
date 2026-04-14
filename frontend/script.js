const API = "http://localhost:5000/api/v1";

// REGISTER
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.status === 201) {
      alert("Registered successfully! Please login.");

     
      window.location.href = "login.html";

    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Error registering");
  }
}

// LOGIN
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    console.log("LOGIN RESPONSE:", data); // debug

    if (data.token) {
      localStorage.setItem("token", data.token);

      // 🔥 FIXED REDIRECT
      window.location.href = "./dashboard.html";

    } else {
      alert(data.message || "Login failed");
    }

  } catch (err) {
    console.error(err);
    alert("Error logging in");
  }
}
// CREATE TASK
async function createTask() {
  const token = localStorage.getItem("token");
  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ title, description })
  });

  loadTasks();
}

// LOAD TASKS
async function loadTasks() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${task.title} 
      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;
    list.appendChild(li);
  });
}

// DELETE TASK
async function deleteTask(id) {
  const token = localStorage.getItem("token");

  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  loadTasks();

}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// AUTO LOAD TASKS ON DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
  loadTasks();
}