import Button from "./components/inputs/Button"
import Checkbox from "./components/inputs/Checkbox"
import RadioButton from "./components/inputs/RadioButton"
import TextInput from "./components/inputs/TextInput"
import Textarea from "./components/Textarea"

function App() {

  const handleClick = (e) => {
    e.preventDefault()
      window.alert("Your message has been sent successfully!")
  

    setTimeout(() => {
      window.location.reload();
    }, 100); 

  };


  return (
    <div className='main-content'>

      <form>

        <h1>Contact Us</h1>

        <div className="flex-box">
          <TextInput label={"First name *"} />
          <TextInput label={"Last name *"} />
        </div>
        <TextInput label={"Email Address *"} />

        <div className="flex-box items-end">
          <RadioButton label={"Query type *"} radiolabelText={"General Enquiry"} />
          <RadioButton radiolabelText={"Support Request"} />
        </div>

        <Textarea label={"Message *"} />

        <Checkbox checkboxlabelText={"I Agree Terms of Use And Policy"} />
        <Button onClick={handleClick} text={"submit"} />
      </form>
    </div>
  )
}

export default App
