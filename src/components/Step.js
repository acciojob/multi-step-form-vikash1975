import React from "react";

function Step({step, formData, handleChange,nextStep, prevStep,handleSubmit}){
  const isStep1Valid = formData.first_name.trim() !== "" && formData.last_name.trim() !== "";
  const isStep2Valid = formData.model.trim() !== "" && formData.car_price.trim() !== "";
  const isStep3Valid = formData.card_info.trim() !== "" && formData.expiry_date.trim() !== "";

    return(
        <div style={{width:"300px", padding:"10px",border:'1px solid black', marginLeft:"20px",marginTop:"10px",borderRadius:"10px", alignItems:"center", justifyContent:"center", backgroundColor:"pink"}}>
            {step===1 && (
                <>
                
                <label>First Name:</label>
                <input type="text"
                       id="first_name"
                       value={formData.first_name}
                       onChange={handleChange}
                       /><br /><br />
                <label>Last Name:</label>
                <input type="text"
                    id="last_name"
                       value={formData.last_name}
                       onChange={handleChange}
                       />  <br /><br />     
                </>
            )}


            {step===2 && (
                <>
                <label>Car Model:</label>
                <input type="text"
                       id="model"
                       value={formData.model}
                       onChange={handleChange}
                       />
                       <br /><br />
                 
                 <label>Car Price:</label>
                 <input type="number"
                 id="car_price"
                 value={formData.car_price}
                 onChange={handleChange}
                 />    <br /><br/>
    
                </>
            )}


            {step===3 && (
                <>
                <label>Card Info:</label>
                <input type="text"
                 id="card_info"
                       value={formData.car_info}
                       onChange={handleChange}
                       /><br /><br />

                       <label>Expiry Date:</label>
                       <input type="date"
                              id="expiry_date"
                              value={formData.expiry_date}
                              onChange={handleChange}
                              /><br /> <br />
                </>
            )}

            <div style={{ marginTop: "20px" }}>
        {step > 1 && <button onClick={prevStep}>Previous</button>}

        {/* Next button = disabled until inputs filled */}
        {step < 3 && (
          <button
            style={{ marginLeft: "10px" }}
            onClick={nextStep}
            disabled={
              (step === 1 && !isStep1Valid) ||
              (step === 2 && !isStep2Valid)
            }
          >
            Next
          </button>
        )}

        {/* Submit button in last step only when valid */}
        {step === 3 && (
          <button
            style={{ marginLeft: "10px" }}
            onClick={handleSubmit}
            disabled={!isStep3Valid}
          >
            Submit
          </button>
        )}
      </div>
        </div>

    );
}


export default Step;