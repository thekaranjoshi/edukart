import React from 'react';
import { Form } from 'react-bootstrap';

/**
* @author
* @function Input
**/

const Input = ({ label, options = [], errorMessage, ...props }) => {
  if (props.type === 'select') {
    return (
      <Form.Group className="mb-3">
        {label && <Form.Label>{label}</Form.Label>}
        <select className="form-select form-select-sm" value={props.value} onChange={props.onChange} aria-label={label || props.placeholder}>
          <option value="">{props.placeholder}</option>
          {options.map((option) => <option key={option.value} value={option.value}>{option.name}</option>)}
        </select>
      </Form.Group>
    );
  }

  return (
    <Form.Group className="mb-3">
      {label && <Form.Label>{label}</Form.Label>}
      <Form.Control aria-label={label || props.placeholder} {...props} />
      {errorMessage && <Form.Text className="text-muted">{errorMessage}</Form.Text>}
    </Form.Group>
  );
}

export default Input
