// ====================================
// Student Attendance System
// Part 1
// ====================================

// Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save Student
const saveBtn = document.getElementById("saveBtn");

if (saveBtn) {

saveBtn.addEventListener("click", saveStudent);

}

function saveStudent(){

const photo=document.getElementById("photo").files[0];
const name=document.getElementById("studentName").value.trim();
const className=document.getElementById("studentClass").value;
const address=document.getElementById("studentAddress").value.trim();
const father=document.getElementById("fatherName").value.trim();
const mother=document.getElementById("motherName").value.trim();
const fatherMobile=document.getElementById("fatherMobile").value.trim();
const motherMobile=document.getElementById("motherMobile").value.trim();

if(name=="" || className==""){

alert("Please Fill Required Details");

return;

}

const reader=new FileReader();

reader.onload=function(){

const student={

id:Date.now(),

photo:reader.result,

name:name,

className:className,

address:address,

father:father,

mother:mother,

fatherMobile:fatherMobile,

motherMobile:motherMobile

};

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

alert("Student Added Successfully");

document.querySelector(".form-box").reset?.();

location.reload();

}

if(photo){

reader.readAsDataURL(photo);

}else{

const student={

id:Date.now(),

photo:"",

name:name,

className:className,

address:address,

father:father,

mother:mother,

fatherMobile:fatherMobile,

motherMobile:motherMobile

};

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

alert("Student Added Successfully");

location.reload();

}

}

// =========================
// Search Student
// =========================

const search=document.getElementById("searchStudent");

if(search){

search.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const result=students.filter(student=>student.name.toLowerCase().includes(value));

console.log(result);

});

}

// =========================
// Delete Student
// =========================

const deleteBtn=document.getElementById("deleteBtn");

if(deleteBtn){

deleteBtn.addEventListener("click",function(){

const name=prompt("Enter Student Name");

if(!name) return;

students=students.filter(student=>student.name.toLowerCase()!=name.toLowerCase());

localStorage.setItem("students",JSON.stringify(students));

alert("Student Deleted");

});

}

// =========================
// Load Students
// =========================

function loadStudents(){

const table=document.getElementById("studentList");

if(!table) return;

table.innerHTML="";

students.forEach(student=>{

table.innerHTML+=`

<tr>

<td>

<img src="${student.photo}" width="60">

</td>

<td>${student.name}</td>

<td>${student.className}</td>

<td>

<button class="present">Present</button>

<button class="absent">Absent</button>

</td>

</tr>

`;

});

}

window.onload=loadStudents;
// ====================================
// PART 2 - Class Wise Attendance
// ====================================

let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

const loadStudentsBtn = document.getElementById("loadStudentsBtn");

if (loadStudentsBtn) {
    loadStudentsBtn.addEventListener("click", loadClassStudents);
}

function loadClassStudents() {

    const selectedClass = document.getElementById("attendanceClass").value;
    const table = document.getElementById("studentList");

    if (!table) return;

    if (selectedClass == "") {
        alert("Please Select Class");
        return;
    }

    table.innerHTML = "";

    const classStudents = students.filter(student => student.className === selectedClass);

    if (classStudents.length === 0) {
        table.innerHTML = `
        <tr>
            <td colspan="4">No Students Found</td>
        </tr>
        `;
        return;
    }

    classStudents.forEach(student => {

        table.innerHTML += `
        <tr>

            <td>
                <img src="${student.photo}" width="60" height="60" style="border-radius:50%;">
            </td>

            <td>${student.name}</td>

            <td>${student.className}</td>

            <td>

                <label>
                    <input type="radio"
                    name="attendance_${student.id}"
                    value="Present">
                    Present
                </label>

                <br>

                <label>
                    <input type="radio"
                    name="attendance_${student.id}"
                    value="Absent">
                    Absent
                </label>

            </td>

        </tr>
        `;

    });

}

// ===============================
// Save Attendance
// ===============================

const saveAttendanceBtn = document.getElementById("saveAttendanceBtn");

if (saveAttendanceBtn) {

    saveAttendanceBtn.addEventListener("click", saveAttendance);

}

function saveAttendance() {

    const date = document.getElementById("attendanceDate").value;
    const selectedClass = document.getElementById("attendanceClass").value;

    if (date == "") {
        alert("Please Select Date");
        return;
    }

    students
        .filter(student => student.className === selectedClass)
        .forEach(student => {

            const checked = document.querySelector(
                `input[name="attendance_${student.id}"]:checked`
            );

            if (!checked) return;

            attendance.push({

                studentId: student.id,

                name: student.name,

                className: student.className,

                date: date,

                status: checked.value

            });

        });

    localStorage.setItem("attendance", JSON.stringify(attendance));

    alert("Attendance Saved Successfully");

}
// ====================================
// PART 3 - Student History
// ====================================

// Class change hone par students load karo
const historyClass = document.getElementById("historyClass");

if (historyClass) {
    historyClass.addEventListener("change", loadHistoryStudents);
}

function loadHistoryStudents() {

    const classValue = document.getElementById("historyClass").value;
    const studentSelect = document.getElementById("historyStudent");

    studentSelect.innerHTML =
        '<option value="">Select Student</option>';

    const classStudents = students.filter(
        s => s.className === classValue
    );

    classStudents.forEach(student => {

        studentSelect.innerHTML += `
        <option value="${student.id}">
            ${student.name}
        </option>
        `;

    });

}

// ===========================
// View History
// ===========================

const viewHistoryBtn =
document.getElementById("viewHistoryBtn");

if (viewHistoryBtn) {

    viewHistoryBtn.addEventListener(
        "click",
        showHistory
    );

}

function showHistory() {

    const studentId =
        Number(document.getElementById("historyStudent").value);

    const table =
        document.getElementById("historyTable");

    table.innerHTML = "";

    const records = attendance.filter(
        a => a.studentId === studentId
    );

    if (records.length === 0) {

        table.innerHTML = `
        <tr>
        <td colspan="2">
        No Attendance Found
        </td>
        </tr>
        `;

        document.getElementById("totalPresent").innerText = 0;
        document.getElementById("totalAbsent").innerText = 0;
        document.getElementById("attendancePercent").innerText = "0%";

        return;
    }

    let present = 0;
    let absent = 0;

    records.forEach(record => {

        if (record.status === "Present")
            present++;
        else
            absent++;

        table.innerHTML += `
        <tr>

        <td>${record.date}</td>

        <td>${record.status}</td>

        </tr>
        `;

    });

    document.getElementById("totalPresent").innerText = present;

    document.getElementById("totalAbsent").innerText = absent;

    const percent = (
        (present / records.length) * 100
    ).toFixed(1);

    document.getElementById("attendancePercent").innerText =
        percent + "%";

}
// ====================================
// PART 4 - Search, Edit & Delete
// ====================================

// -------- SEARCH STUDENT --------

const searchInput = document.getElementById("searchStudent");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const result = students.filter(student =>
            student.name.toLowerCase().includes(value)
        );

        console.clear();
        console.table(result);

    });

}

// -------- EDIT STUDENT --------

const editBtn = document.getElementById("editBtn");

if (editBtn) {

    editBtn.addEventListener("click", editStudent);

}

function editStudent() {

    const studentName = prompt("Enter Student Name To Edit");

    if (!studentName) return;

    const student = students.find(s =>
        s.name.toLowerCase() === studentName.toLowerCase()
    );

    if (!student) {

        alert("Student Not Found");

        return;

    }

    const newName = prompt("New Name", student.name);

    if (newName) {

        student.name = newName;

    }

    const newClass = prompt("New Class", student.className);

    if (newClass) {

        student.className = newClass;

    }

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Updated Successfully");

}

// -------- DELETE STUDENT --------

const deleteStudentBtn = document.getElementById("deleteBtn");

if (deleteStudentBtn) {

    deleteStudentBtn.addEventListener("click", deleteStudent);

}

function deleteStudent() {

    const studentName = prompt("Enter Student Name To Delete");

    if (!studentName) return;

    const index = students.findIndex(s =>
        s.name.toLowerCase() === studentName.toLowerCase()
    );

    if (index === -1) {

        alert("Student Not Found");

        return;

    }

    if (confirm("Delete this student permanently?")) {

        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        alert("Student Deleted Successfully");

    }

}
// ====================================
// PART 5 - Dashboard & Final
// ====================================

// Dashboard
function loadDashboard() {

    const totalStudents = document.getElementById("totalStudents");
    const presentToday = document.getElementById("presentToday");
    const absentToday = document.getElementById("absentToday");

    if (!totalStudents) return;

    const today = new Date().toISOString().split("T")[0];

    totalStudents.innerText = students.length;

    const todayAttendance = attendance.filter(a => a.date === today);

    const present = todayAttendance.filter(a => a.status === "Present").length;
    const absent = todayAttendance.filter(a => a.status === "Absent").length;

    presentToday.innerText = present;
    absentToday.innerText = absent;

}

// ====================================
// Student Count
// ====================================

function studentCountByClass(className){

    return students.filter(s=>s.className===className).length;

}

// ====================================
// Attendance Percentage
// ====================================

function attendancePercentage(studentId){

    const records=attendance.filter(a=>a.studentId===studentId);

    if(records.length===0) return 0;

    const present=records.filter(r=>r.status==="Present").length;

    return ((present/records.length)*100).toFixed(1);

}

// ====================================
// Duplicate Student Check
// ====================================

function studentExists(name,className){

return students.some(student=>

student.name.toLowerCase()==name.toLowerCase()

&&

student.className==className

);

}

// ====================================
// Auto Backup
// ====================================

window.addEventListener("beforeunload",()=>{

localStorage.setItem("students",JSON.stringify(students));

localStorage.setItem("attendance",JSON.stringify(attendance));

});

// ====================================
// System Start
// ====================================

window.addEventListener("load",()=>{

loadStudents();

loadDashboard();

});