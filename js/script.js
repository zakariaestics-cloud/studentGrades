const studentData = [];

// I created a function to add a student to the studentData array.
//  The function takes in the student's name, email, and an array of grades.
//   It creates a student object and pushes it to the studentData array. 
// The function returns a success message.
function addStudent(Name, email, grades){
    let filteredGrades=[];
    filteredGrades= grades.filter((grade)=>typeof grade == "number")
    const student = {
        "Name": Name.toLowerCase(), // I stored names in lowercase to make searching easier
        "email": email,
        "grades": filteredGrades,
    }
    studentData.push(student);
    return `Student ${Name} added successfully.`;
}
console.log(addStudent("Alice", "alice@gmail.com", [15,19,,11,12,11,18])); // pass
console.log(addStudent("Hamza", "alice@gmail.com", [15,0,5,2,10,11,17])); //fails
console.log(addStudent("zakariae", "alice@gmail.com", [15,19,,18,18,19,15])); // high graded
console.log(addStudent("Adil", "adil@gmail.com", [13,19,,17,18,19,13])); // high graded

// testing console.log(addStudent("moustafa", "moustafa@gmail.com", [15,19,,11,12,11]));
function handleInputs(){
    let gradesArray= [];
    let Add = document.getElementById("Add");

    let name = document.getElementById("name");
    let email = document.getElementById("email");

    let math = document.getElementById("math");
    let physics = document.getElementById("physics");
    let philosophy = document.getElementById("philosophy");
    let arabic = document.getElementById("arabic");
    let english = document.getElementById("english");
    let history = document.getElementById("history");
    
    console.log(gradesArray)
    Add.addEventListener("click", ()=>{
        gradesArray= [Number(math.value),Number(physics.value),Number(philosophy.value),Number(arabic.value),Number(english.value),Number(history.value)]
        console.log(addStudent(name.value,email.value,gradesArray))
        console.log(gradesArray)
    })
}
console.log(handleInputs());
// This function looks for a student by name in the studentData array. 
function getStudent(Name){
    lowered = Name.toLowerCase(); // convert the input name to lowercase for comparison
    // I checked if the student exists in the array by filtering the array
    let existingStudent = studentData.filter(student => student.Name === lowered);
    // If the student doesn't exist the array will be empty 
    if(existingStudent.length > 0){
        // console.log("student found");
        return studentData.filter(student => student.Name === lowered);
    }else{
        return false; // this will be sent to other function
    }
}
console.log(getStudent("zakariae"))
// I couldn't delete the whole object because I don't have an id 
function getStudentIndex(name){
    lowered = name.toLowerCase();
    for(const index in studentData){
        if(studentData[index].Name === lowered){
            return index
    }
} return -1; // if student not found
}
// This function removes a student from the studentData array by name. 
function removeStudent(name,email){
    if(getStudentIndex !== -1 &&getStudent(name)[0].email === email){
        // Splice is used to remove the student from the array
        //  and not just return a new array
        studentData.splice(getStudentIndex(name),1);
        return `Student ${name} removed successfully.`;
    }else{
        return "something went wrong!";
    }
}
// I need to create a function that tests the grade and returns pass or fail 
function calculateGrade(name){
    const student = getStudent(name);
    let sum = student[0].grades.reduce((a,b) => a + b);

    // This cannot access student grades  
    // console.log(student.grades);
    // I found out that it was an array 
    // return student[0].grades;  This works
    let avg = sum / student[0].grades.length;
    return avg.toFixed(2);
}
function testGrade(name){
    const avg = calculateGrade(name);
    if(avg>10){
        console.log(`You scored ${avg}`);
        if(avg>13){
            return "High graded!"
        }else{
            return "pass";
        }
    }else{
         console.log(`You scored ${avg}`);
        return `student ${name} failed`;
    }
}
// I need to show a list of students of the highest grades
function topStudents(){
    // This will store the names of students who passed 
    let arr=[];
    studentData.map((student)=>{
        if(student.grades.reduce((a,b)=>a+b)/student.grades.length>10){
            arr.push(student);
        }
    });
    return arr;
    }

function sortTopStudents(){
    let filtered= topStudents();
    filtered.sort((a,b)=>b.grades.reduce((one,two)=>one+two)- a.grades.reduce((one,two)=>one+two))
    return filtered;
}
const div= document.getElementById("inner-div");
// connect display to the document so it shows at the begining. 
console.log(displayTopStudents())
function displayTopStudents(){
    succeeded= sortTopStudents();
    // this isn't best practicality which requires me to think 
    // more about calculating the grade in someway and not having to do every time
    // <  student.grades.reduce((a,b)=>a+b)/student.grades.length   >
    const message = succeeded.map((student)=>`Student:<h2 class="studentName"> ${student.Name}:</h2> <h3 class="studentGrade">${student.grades.reduce((a,b)=>a+b)/student.grades.length}</h3><hr>`)
    div.innerHTML = message;
    const refreshBtn= document.createElement("button");
    refreshBtn.className= "refresh";
    refreshBtn.textContent= "Refresh"
    div.appendChild(refreshBtn)
    refreshBtn.addEventListener("click",()=>{displayTopStudents()})
}
// let's create functionality for the refresh button 


displayTopStudents()
console.log(testGrade("hamza"))

// console.log(displayTopStudents())