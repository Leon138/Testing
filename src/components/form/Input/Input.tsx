import React from 'react';
import { Field, useField } from 'formik';
import '../Input.scss';


interface IInputProps {
  id: string;
  name: string;
  type: string;
  placeholder?: string;
  autoComplete?: string;
  accept?: string;
}

export const Input = (props: IInputProps) => {
  const { id, name, type = 'text', placeholder, accept, autoComplete } = props;

  const [field, meta, helpers] = useField(name);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (type === 'file') {
      const file = event.currentTarget.files?.[0] || null;
      helpers.setValue(file);
    } else {
      field.onChange(event);
    }
  };
        
  return (
    <>
      <Field
        id={id}
        name={name}
        type={type}
        className='form-input'
        autoComplete={autoComplete}
        placeholder={placeholder}
        accept={accept}
        onChange={handleChange}
        value={type === 'file' ? undefined : field.value}
      />  
    </>
  )
};
