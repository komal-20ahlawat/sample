
import './App.css'

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const username =formData.get("username");
    const password = formData.get("password");

    console.log("Username", username);
    console.log("Password", password);
    console.log("Form submitted");
  }

  return (
    <>
    <div>
      <form className="form" action="" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <label htmlFor="username">Username</label>
        <br></br><br></br>
        <input id="username" type="text" placeholder="Enter username"></input>
        <br></br><br></br>
        <label htmlFor="password">Password</label>
        <br></br><br></br>
        <input id="password" type="password" placeholder="Password" name="password" ></input>
        <br></br>
        <br></br>
        <button type="submit">Sign in</button>
        <p>Don't have an account?
          <span><a href="">Sign Up</a>
        </span> </p>
      </form>  
    </div>
    </>
  )
}


export default App
