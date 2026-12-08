import UserComponent from "./UserComponent"
import FetchUsers from "./FetchUsers";
import FetchProducts from "./FetchProducts"
import Stopwatch from "./Stopwatch";
import DisplayInput from "./DisplayInput";
import Smartsearch from "./Smartsearch";
import Users from "./components/Users";
import Posts from "./components/Posts";
import DataFetcher from "./components/DataFetcher";
import Counter from "./components/Counter"
import Favorite from "./components/Favorite";
import Products from "./components/Products"
import Parent from "./components/Parent";
function App() {
  // const students = [
  //   { name: "Rahul", marks: 85 },
  //   { name: "Priya", marks: 45 },
  //   { name: "Amit", marks: 92 },
  //   { name: "Sneha", marks: 65 },
  //   { name: "Rohan", marks: 30 }
  // ];

  const employee = {
    name: "Divya",
    age: 26,
    salary: 45000,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
      city: "Pune",
      country: "India"
    },
    // manager: "Nayan"
  };
  const updatedEmp = {
    ...employee,
    salary: 55000, 
    experience: "4 years",
    
  };


  const skills = ["HTML", "CSS", "JavaScript", "React", "PHP"];

  // Extract HTML and CSS into separate variables.
  const[ skill1, skill2] = skills;

  // Skip JavaScript.
  const [ tech1, tech2, , tech3, tech4] = skills;

  // Store the remaining skills in another array.
  const technologies = [...skills];
  // Extract name, age and salary.
  const {name, age, salary} = employee;

  // Rename name to employeeName.
  const {name: employeeName} =employee;

  // Extract the city from the nested address object./
  const{
    address: { city}
  } = employee;

  // Create a new employee object with all the existing properties, but update the salary to ₹55,000 and add a new property called experience: "4 years".

  
  // Try accessing the employee's manager name safely, even though the manager property doesn't exist.
  const managerName = employee?.manager;

  // const studNames = students.map( s => s.name)
  // const scoredHighest = students.filter((s) => s.marks > 60).map((s) => s.name);
  // const avgMarks = students.reduce((acc, s) => acc + s.marks, 0) / students.length;
  // const sortByMarks = students.sort((a,b)=> b.marks - a.marks);

  return (
    // <>
    //   <h2>1.Map method to display names of students</h2>
    //   {studNames} 
    //   <h2>2.Students who scored more than 60 using filter() </h2>
    //   {scoredHighest}   
    //   <h2>3. Calculate the average marks using reduce()</h2>
    //   { avgMarks}
    //   <h2>Sort students from highest to lowest marks using sort().</h2>
    //   {sortByMarks.map((s) => s.name)}
    // </>
    // <div className="container">
    //   <h2>{`Extract Name: ${name}, Age: ${age} and Salary: ${salary}.`}</h2>
    //   <h3>{`Variable employeeName: ${employeeName}`}</h3>
    //   <h4>{`Extract the city from the nested address object: ${city}`}</h4>
    //   <h4>{`Skills: ${skill1} ${skill2}`}</h4>
    //   <h4>{`List of technologies exculding JavaScript: ${tech1} ${tech2} ${tech3} ${tech4}`}</h4>
    //   <h4>{`Technologies array: ${technologies}`}</h4>
    //   <p>{`Updated employee Salaray: ${updatedEmp.salary}, Total Exp: ${updatedEmp.experience}`}</p>
    //   {/* My name is Rahul, I am 28 years old and I work in Pune. */}
    //   <p>{`My name is ${updatedEmp.name}, I am ${updatedEmp.age} years old and I work in ${updatedEmp.address.city}` }</p>
    //   <p>{`Emp manager name: ${managerName}`}</p>
    // </div>
    <>
      {/* <FetchProducts /> */}
      {/* <UserComponent/> */}
      {/* <Smartsearch /> */}
      {/* <DisplayInput/>
      <Stopwatch />
      <FetchUsers /> */}
      {/* <Users /> */}
      {/* <Posts /> */}
      {/* <DataFetcher/>
      <Counter/> */}
      {/* <Favorite />
        <Products/ > */}
        <Counter />

    </>
    
  )
}

export default App
