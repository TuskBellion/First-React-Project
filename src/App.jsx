import './App.css';
import picDemo from "../src/assets/img/logo.jpg";

let date = new Date().toLocaleDateString();
let time = new Date().toLocaleTimeString();
const welcome = [
  "Welcome to React world",
  "We will learn interesting knowledge about React",
  "Have a good day"
];

const name = ["Nam", "Hiếu", "Hoa", "Linh", "Ngọc", "Minh", "Tùng", "Bảo"];
const result = true;
const user = {
  ten:"Hà",
  age:18,
};

function randomTitle(){
  return Math.floor(Math.random() * welcome.length);
}

function randomName(){
  return Math.floor(Math.random() * name.length);
}



function Header(){
  const title = welcome[randomTitle()];
  const nameTitle = name[randomName()];
  return (
    <>
    <h1>{title}</h1>
    <p>Today is <strong>{date}</strong>. Current time is {" "}
    <strong>{time}</strong>
    </p>

    <h2>Hello {nameTitle}</h2>

    <p>{result?"Login successful":"Login failed"}

    </p>

    <p>{1+1}

    </p>
    
    <p>
   Tên: {user.ten} -Tuổi: {user.age}
    </p>

  {/* chèn hình ảnh */}

  <img src={picDemo} width={"200px"} height={"200px"}  alt="" />
    </>

  );
}



function App() {
  return (
    <>
  <Header></Header>
 
    </>
  )
}

export default App
