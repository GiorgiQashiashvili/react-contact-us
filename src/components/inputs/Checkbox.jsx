function Checkbox({ label, checkboxlabelText }) {
    return (<div className="checkbox">
        {label && <label>{label}</label>}

        <div className="flex-box checkbox-wrapper">

            <input type="checkbox" />
            {<label>{checkboxlabelText}</label>}
        </div>

    </div>)
}

export default Checkbox