const menuItems = document.querySelectorAll(".first-dash");

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    const pageName = item.innerText.trim();
    if (pageName === "Products") {
      window.location.href = "index.html";
    } else if (pageName === "Teachers") {
      window.location.href = "teachers.html";
    } else if (pageName === "Students") {
      window.location.href = "students.html";
    }
  });
});

const API_URL = "https://payload-api-2.onrender.com/api/teachers";
const addTeacherBtn = document.getElementById("add-teacher-btn");
const modal = document.getElementById("teacherModal");
const closeModal = document.querySelector(".close");
const teacherForm = document.getElementById("teacherForm");
const teachersList = document.querySelector(".teachers-list");
const modalTitle = document.getElementById("modalTitle");

let editId = null;

addTeacherBtn.onclick = () => {
  modal.style.display = "flex";
  teacherForm.reset();
  modalTitle.textContent = "Add Teacher";
  editId = null;
};

closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

async function fetchTeachers() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderTeachers(data.docs);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

function renderTeachers(teachers) {
  teachersList.innerHTML = "";
  teachers.forEach((t, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${t.firstName}</td>
      <td>${t.lastName}</td>
      <td>${t.email}</td>
      <td>${t.age}</td>
      <td>${t.gender}</td>
      <td>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </td>
    `;

    tr.querySelector(".edit-btn").addEventListener("click", () => {
      editTeacher(t);
    });

    tr.querySelector(".delete-btn").addEventListener("click", () => {
      deleteTeacher(t.id);
    });

    teachersList.appendChild(tr);
  });
}

teacherForm.onsubmit = async (e) => {
  e.preventDefault();

  const teacher = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value,
    gender: document.getElementById("gender").value,
  };

  try {
    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacher),
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacher),
      });
    }

    modal.style.display = "none";
    fetchTeachers();
  } catch (err) {
    console.error("Save error:", err);
  }
};

async function deleteTeacher(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTeachers();
  } catch (err) {
    console.error("Delete error:", err);
  }
}

function editTeacher(teacher) {
  editId = teacher.id;
  modal.style.display = "flex";
  modalTitle.textContent = "Edit Teacher";
  document.getElementById("firstName").value = teacher.firstName;
  document.getElementById("lastName").value = teacher.lastName;
  document.getElementById("email").value = teacher.email;
  document.getElementById("age").value = teacher.age;
  document.getElementById("gender").value = teacher.gender;
}

fetchTeachers();
