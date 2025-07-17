function TextInput({ label }) {
    return (<div className="input-container">
        {label && <label>{label}</label>}
        <input type="text" />
    </div>)
}

export default TextInput