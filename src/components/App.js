
import React,{useState} from "react";
import './../styles/App.css';
import Step from './Step.js';

function App(){
  const [currentStep, setCurrentStep]=useState(1);

  const [formData, setFormData]=useState({
     first_name: "",
    last_name: "",
    model: "",
    car_price: "",
    card_info: "",
    expiry_date: ""
  });

const nextStep=()=> setCurrentStep(currentStep+1);



const prevStep=()=>setCurrentStep(currentStep-1);



const handleChange=(e)=>{
  setFormData({...formData,
    [e.target.id]:e.target.value
  })
};


const handleSubmit=(e)=>{
  e.preventDefault;
  alert("Form submitted successfully!");
  console.log("Final Data:", formData); 
}

  return(
   <div style={{width:"500px", height:'300px', background:"orange", margin:"50px"}}>
    <h2> Multi Step Form</h2>

    <Step  
    step={currentStep}
    formData={formData}
    handleChange={handleChange}
    nextStep={nextStep}
    prevStep={prevStep}
    handleSubmit={handleSubmit}
    />
   </div>
  );
}

export default App;
