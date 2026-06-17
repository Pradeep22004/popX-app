// src/pages/CreateAccount/CreateAccount.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../../components/FormInput/FormInput';
import Button from '../../components/Button/Button';
import './CreateAccount.css';

function CreateAccount() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email address is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    if (!formData.isAgency) newErrors.isAgency = 'Please select an option';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      navigate('/account-settings', { replace: true });
    }
  };

  return (
    <div className="create-account-page">
      <h1 className="create-account-title">
        Create your <br /> PopX account
      </h1>

      <form className="account-form" onSubmit={handleSubmit}>
        <FormInput
          label="Full Name"
          required
          id="fullName"
          name="fullName"
          placeholder="Enter full name"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />
        <FormInput
          label="Phone number"
          required
          id="phone"
          name="phone"
          type="tel"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <FormInput
          label="Email address"
          required
          id="email"
          name="email"
          type="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormInput
          label="Password"
          required
          id="password"
          name="password"
          type="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormInput
          label="Company name"
          id="company"
          name="company"
          placeholder="Enter company name"
          value={formData.company}
          onChange={handleChange}
        />

        <div className="radio-group">
          <label className="radio-group-title">
            Are you an Agency?<span className="required">*</span>
          </label>
          <div className="radio-options">
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={handleChange}
              />
              Yes
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={handleChange}
              />
              No
            </label>
          </div>
          {errors.isAgency && <p className="field-error">{errors.isAgency}</p>}
        </div>

        <Button type="submit" variant="primary" className="create-account-btn">
          Create Account
        </Button>
      </form>
    </div>
  );
}

export default CreateAccount;