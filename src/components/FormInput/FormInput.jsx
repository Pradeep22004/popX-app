// src/components/FormInput/FormInput.jsx
import './FormInput.css';

function FormInput({ label, required = false, id, name, type = 'text', placeholder, value, onChange, error }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        className={`form-input ${error ? 'input-error' : ''}`}
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default FormInput;