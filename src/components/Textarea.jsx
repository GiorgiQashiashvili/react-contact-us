function Textarea({ label }) {
    return (<div className="input-container">
        {label && <label>{label}</label>}
        <textarea />
    </div>)
}

export default Textarea