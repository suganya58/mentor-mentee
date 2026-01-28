let mentors = JSON.parse(localStorage.getItem("mentors")) || [];
let mentees = JSON.parse(localStorage.getItem("mentees")) || [];
let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

let editMentor = null;
let editMentee = null;

const mentorName = document.getElementById("mentorName");
const mentorSkill = document.getElementById("mentorSkill");
const mentorTable = document.getElementById("mentorTable");
const mentorSelect = document.getElementById("mentorSelect");

const menteeName = document.getElementById("menteeName");
const menteeDept = document.getElementById("menteeDept");
const menteeTable = document.getElementById("menteeTable");
const menteeSelect = document.getElementById("menteeSelect");

const assignmentList = document.getElementById("assignmentList");

window.onload = () => {
  loadMentors();
  loadMentees();
  loadAssignments();
  updateCounts();
  showSection("dashboard");
};

function showSection(id) {
  document.querySelectorAll(".content > div")
    .forEach(d => d.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* --------- MENTOR --------- */
function loadMentors() {
  mentorTable.innerHTML = "";
  mentorSelect.innerHTML = "<option value=''>Select Mentor</option>";

  mentors.forEach((m, i) => {
    mentorTable.innerHTML += `
      <tr>
        <td>${m.name}</td>
        <td>${m.skill}</td>
        <td>
          <button onclick="editMentorData(${i})">Edit</button>
          <button onclick="deleteMentor(${i})">Delete</button>
        </td>
      </tr>`;
    mentorSelect.innerHTML += `<option>${m.name}</option>`;
  });

  localStorage.setItem("mentors", JSON.stringify(mentors));
}

function addMentor() {
  if (!mentorName.value || !mentorSkill.value) return alert("Fill all fields");

  if (editMentor === null)
    mentors.push({ name: mentorName.value, skill: mentorSkill.value });
  else {
    mentors[editMentor] = { name: mentorName.value, skill: mentorSkill.value };
    editMentor = null;
  }

  mentorName.value = mentorSkill.value = "";
  loadMentors();
  updateCounts();
}

function editMentorData(i) {
  mentorName.value = mentors[i].name;
  mentorSkill.value = mentors[i].skill;
  editMentor = i;
}

function deleteMentor(i) {
  if (!confirm("Delete mentor?")) return;
  const name = mentors[i].name;
  mentors.splice(i, 1);
  assignments = assignments.filter(a => a.mentor !== name);
  loadMentors();
  loadAssignments();
  updateCounts();
}

/* --------- MENTEE --------- */
function loadMentees() {
  menteeTable.innerHTML = "";
  menteeSelect.innerHTML = "<option value=''>Select Mentee</option>";

  mentees.forEach((m, i) => {
    menteeTable.innerHTML += `
      <tr>
        <td>${m.name}</td>
        <td>${m.dept}</td>
        <td>
          <button onclick="editMenteeData(${i})">Edit</button>
          <button onclick="deleteMentee(${i})">Delete</button>
        </td>
      </tr>`;
    menteeSelect.innerHTML += `<option>${m.name}</option>`;
  });

  localStorage.setItem("mentees", JSON.stringify(mentees));
}

function addMentee() {
  if (!menteeName.value || !menteeDept.value) return alert("Fill all fields");

  if (editMentee === null)
    mentees.push({ name: menteeName.value, dept: menteeDept.value });
  else {
    mentees[editMentee] = { name: menteeName.value, dept: menteeDept.value };
    editMentee = null;
  }

  menteeName.value = menteeDept.value = "";
  loadMentees();
  updateCounts();
}

function editMenteeData(i) {
  menteeName.value = mentees[i].name;
  menteeDept.value = mentees[i].dept;
  editMentee = i;
}

function deleteMentee(i) {
  if (!confirm("Delete mentee?")) return;
  const name = mentees[i].name;
  mentees.splice(i, 1);
  assignments = assignments.filter(a => a.mentee !== name);
  loadMentees();
  loadAssignments();
  updateCounts();
}

/* --------- ASSIGN --------- */
function assignMentor() {
  if (!mentorSelect.value || !menteeSelect.value) return alert("Select both");
  assignments.push({ mentor: mentorSelect.value, mentee: menteeSelect.value });
  loadAssignments();
  updateCounts();
}

function loadAssignments() {
  assignmentList.innerHTML = "";
  assignments.forEach(a =>
    assignmentList.innerHTML += `<li>${a.mentor} → ${a.mentee}</li>`
  );
  localStorage.setItem("assignments", JSON.stringify(assignments));
}

/* --------- SEARCH --------- */
function searchMentors(key) {
  mentorTable.innerHTML = "";
  mentors.filter(m =>
    m.name.toLowerCase().includes(key.toLowerCase()) ||
    m.skill.toLowerCase().includes(key.toLowerCase())
  ).forEach(m => {
    mentorTable.innerHTML += `<tr><td>${m.name}</td><td>${m.skill}</td><td>-</td></tr>`;
  });
}

function searchMentees(key) {
  menteeTable.innerHTML = "";
  mentees.filter(m =>
    m.name.toLowerCase().includes(key.toLowerCase()) ||
    m.dept.toLowerCase().includes(key.toLowerCase())
  ).forEach(m => {
    menteeTable.innerHTML += `<tr><td>${m.name}</td><td>${m.dept}</td><td>-</td></tr>`;
  });
}

/* --------- DASHBOARD --------- */
function updateCounts() {
  document.getElementById("mentorCount").innerText = mentors.length;
  document.getElementById("menteeCount").innerText = mentees.length;
  document.getElementById("assignCount").innerText = assignments.length;
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
