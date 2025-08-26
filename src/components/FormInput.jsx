function FormInput({ label, name, type, onChange }) {
    return (
      <div>
        <label htmlFor={name}>{label}</label>
        <input type={type} name={name} id={name} required onChange={onChange} />
      </div>
    );
  }
  
  export default FormInput;
  