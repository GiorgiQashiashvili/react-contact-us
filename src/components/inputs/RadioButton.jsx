function RadioButton({ label, radiolabelText }) {
    return (<div className="input-container">
        {label && <label>{label}</label>}


        <div className="flex-box radio-button-wrapper">

            <input type="radio" />
            {<label>{radiolabelText}</label>}
        </div>

    </div>)
}

export default RadioButton