// sidebar toggle functionality
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementsByClassName("sidebar");
toggleBtn.addEventListener("click", () => {
  sidebar[0].classList.toggle("visible");
});
// Add user functionality
let userCount = 1;
document.getElementById("saveBtn").addEventListener("click", () => {
  const Name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const role = document.getElementById("role").value;
  if (!Name || !email || !role) {
    alert("All fields are required");
    return;
  }
  const tbody = document.getElementById("tbody");
  const Trow = document.createElement("tr");
  Trow.innerHTML = `
    <td>${userCount++}</td>
    <td>${Name}</td>
    <td>${email}</td>
    <td>${role}</td>
    <td>
      <button class="btn btn-sm btn-danger">Delete</button>
    </td>
  `;
  tbody.appendChild(Trow);
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("role").value = "";
});
// Delete functionality
document.getElementById("tbody").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-danger")) {
    e.target.closest("tr").remove();
  }
});
