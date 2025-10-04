const studentData = [];
// I created a function to add a student to the studentData array.
//  The function takes in the student's name, email, and an array of grades.
//   It creates a student object and pushes it to the studentData array. 
// The function returns a success message.
function addStudent(Name, email, grades){
    const student = {
        "Name": Name.toLowerCase(), // I stored names in lowercase to make searching easier
        "email": email,
        "grades": grades
    }
    studentData.push(student);
    return `Student ${Name} added successfully.`;
}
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
    gradesArray= [math,physics,philosophy,arabic,english,history]
    Add.addEventListener("click", ()=>{
        console.log(addStudent(name.value,email.value,gradesArray))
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

// console.log(div);
function topStudents(){
    let succeeded= []; // for array of arrays{name, grade}
    // This will store the names of students who passed 
    for(const each of studentData){
        let student = []; // temporary array to store name and grade
        if(each.grades.reduce((a,b)=>a+b)/each.grades.length >10){
            student.push(each.Name,each.grades.reduce((a,b)=>a+b)/each.grades.length);
        } 
        succeeded.push(student);
    }
    // the sorting didn't work first due to some empty arrays 
    
    return succeeded;
}
function removeEmptyValuesOfTopStudents(){
    succeeded= topStudents();
    let filtered= succeeded.filter(student => student.length != 0);
    return filtered;
}
function sortTopStudents(){
    let filtered= removeEmptyValuesOfTopStudents();
    filtered.sort((a,b) => b[1]-a[1]);
    return filtered;
}
const div= document.getElementById("div");
function displayTopStudents(){
    succeeded= sortTopStudents();
    // I looped through the succeeded array 
    // and created elements to display the names and grades 
    for(let i=0;i<succeeded.length;i++){
        // This will filter out empty arrays 
        if(succeeded[i].length!= 0){
            // I am creating new elements 
            let name= document.createElement("h3");
        let grade= document.createElement("h4");
        // assigning values than appending to the div 
     name.textContent= `${succeeded[i][0]}`;
     grade.textContent= `${succeeded[i][1].toFixed(2)}`;
        div.appendChild(name);
        div.appendChild(grade);
        }
    }
}
console.log(addStudent("Alice", "alice@gmail.com", [15,19,,11,12,11])); // pass
console.log(addStudent("Hamza", "alice@gmail.com", [15,0,5,2,10,11])); //fails
console.log(testGrade("hamza"))
console.log(addStudent("zakariae", "alice@gmail.com", [15,19,,18,18,19])); // high graded
console.log(addStudent("Adil", "adil@gmail.com", [13,19,,17,18,19])); // high graded
console.log(displayTopStudents())