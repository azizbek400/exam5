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

let show = document.querySelector(".show");

fetch("https://payload-api-2.onrender.com/api/posts")
  .then((data) => data.json())
  .then((data2) => readData(data2));

function readData(data2) {
  show.innerHTML = "";
  data2.docs.map((obj) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <h2>${obj.firstName} ${obj.lastName || ""}</h2>
        <p><b>ID:</b> ${obj.id}</p>
        <p><b>Email:</b> ${obj.email}</p>
        <p><b>Created:</b> ${obj.createdAt}</p>
        <p><b>Updated:</b> ${obj.updatedAt}</p>
        <button class="btnDelete">Delete</button>
        <button class="btnEdit">Edit</button>
    `;

    card.querySelector(".btnDelete").addEventListener("click", () => {
      if (confirm("Rostdan ham o‘chirmoqchimisiz?")) {
        fetch(`https://payload-api-2.onrender.com/api/posts/${obj.id}`, {
          method: "DELETE",
        })
          .then((res) => {
            if (!res.ok) throw new Error("Delete failed");
            card.remove();
          })
          .catch((err) => console.error(err));
      }
    });

    card.querySelector(".btnEdit").addEventListener("click", () => {
      const newFirstName = prompt("Yangi FirstName kiriting:", obj.firstName);
      const newEmail = prompt("Yangi Email kiriting:", obj.email);

      if (!newFirstName || !newEmail) {
        alert("Hammasini todirish shart!");
        return;
      }

      fetch(`https://payload-api-2.onrender.com/api/posts/${obj.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: newFirstName,
          email: newEmail,
        }),
      })
        .then((res) => res.json())
        .then((updated) => {
          card.querySelector("h2").innerText =
            updated.firstName + " " + (updated.lastName || "");
          card.querySelector(
            "p:nth-child(3)"
          ).innerHTML = `<b>Email:</b> ${updated.email}`;
        })
        .catch((err) => console.error(err));
    });

    show.appendChild(card);
  });
}

const addBtn = document.getElementById("add-teacher-btn");

let modal = document.getElementById("teacherModal");
if (!modal) {
  modal = document.createElement("div");
  modal.id = "teacherModal";
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-content">
      <span id="closeModal" class="close">&times;</span>
      <h2>Add Teacher</h2>
      <form id="teacherForm">
        <input placeholder="name" type="text" id="firstName" />

        <input placeholder="last name" type="text" id="lastName" />

        <input placeholder="id" type="text" id="teacherId" />

        <input placeholder="class" type="text" id="className" />

        <input placeholder="email" type="email" id="email" />

        <button type="submit">Save</button>
      </form>
    </div>
  `;
  document.body.appendChild(modal);
}

const closeModal = document.getElementById("closeModal");
const teacherForm = document.getElementById("teacherForm");

addBtn.addEventListener("click", () => {
  modal.style.display = "block";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

teacherForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const teacherId = document.getElementById("teacherId").value.trim();
  const className = document.getElementById("className").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!firstName || !lastName || !teacherId || !className || !email) {
    alert("Sizda toldirilmagan ma’lumot mavjud!");
    return;
  }

  fetch("https://payload-api-2.onrender.com/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      id: teacherId,
      className,
      email,
    }),
  })
    .then((res) => res.json())
    .then((newTeacher) => {
      fetch("https://payload-api-2.onrender.com/api/posts")
        .then((data) => data.json())
        .then((data2) => readData(data2));

      teacherForm.reset();
      modal.style.display = "none";
    })
    .catch((err) => console.error(err));
});
