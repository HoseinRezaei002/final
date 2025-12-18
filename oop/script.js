fetch("students.json").then(response => response.json())
    .then(data => {
        data.forEach(student => { console.log("Name:", student.name); console.log("Age:", student.age); console.log("Course:", student.course); console.log("------"); });
    }).catch(error => console.error("Error:", error));