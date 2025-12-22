import { useState } from 'react';
import { useField } from 'formik';
import '../Input.scss'

interface Options {
  value: string,
  label: string
  disabled?: boolean
}

interface DropDownProps {
  name: string;
  setFieldValue: (field: string, value: any) => void;
}

const options: Options[] = [
  { value: "", label: "Выберите тип системы", disabled: true },
  { value: "Sed ut perspiciatis", label: "Sed ut perspiciatis" },
  { value: "Nemo enim ipsam", label: "Nemo enim ipsam" },
  { value: "Et harum quidem", label: "Et harum quidem" },
  { value: "Temporibus autem", label: "Temporibus autem" },
  { value: "Itaque earum rerum", label: "Itaque earum rerum" },
];

export const DropDown = ({ name, setFieldValue }: DropDownProps) => {
  const [field, meta, helpers] = useField('systemType');
  const [isFocused, setIsFocused] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0].label);

  const handleSelect = (option: Options) => {
    if (!option.disabled) {
      setSelectedOption(option.label);
      setIsFocused(false);
      setFieldValue(name, option.value);
    }
  };

  return (
    <div className={`select-wrapper ${isFocused ? 'focused' : ''}`}>
      <div 
        className='form-input select'
        onClick={() => setIsFocused(!isFocused)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
      {selectedOption}
      </div>
      {isFocused && (
        <div className="options-container">
          {options.map((option, index) => (
            <div 
              key={index} 
              className={`option ${option.disabled ? 'disabled' : ''}`} 
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}