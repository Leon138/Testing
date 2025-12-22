import { Form, Formik } from 'formik';
import { Input } from './Input/Input';
import { DropDown } from './Dropdown/Dropdown';
import { ProgressBar } from './Progress-bar/Progress-bar';
import './Form.scss'

interface FormValues {
  systemType: string;
  email: string;
  yourName: string;
  progress: number;
  file: File | null;
}

export const ContactForm = () => {

  const initialValues: FormValues = {
    systemType: '',
    email: '',
    yourName: '',
    progress: 0,
    file: null,
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => console.log(values)}
    >
      {({ values, setFieldValue }) => (
        <Form className='form'>
          <div className='form__container'>
            <DropDown 
              name="systemType"
              setFieldValue={setFieldValue} 
            />
            <Input 
              id="email"
              name="email"
              type="text"
              placeholder='Ваш e-mail'
              autoComplete='off'
            />
            <Input
              id="yourName"
              name="yourName"
              type="text"
              autoComplete="off" 
              placeholder='Ваше имя'   
            />
          </div>
          <div className='form__progress-container'>
            <ProgressBar 
              progress={values.progress}  
              onProgressChange={(value) => {
                setFieldValue('progress', value);
              }} 
            />
            <div className='attach-file'>
              <label className="attach-file__input">	
                <Input 
                  id="file" 
                  name="file" 
                  type="file" 
                  accept=".pdf, .doc, .docx, .png, .jpg"
                  />
                  <span className='attach-file__text'>прикрепить файл</span>
                </label>
            </div>
          </div>
          <button className="form__button" type="submit">отправить</button>
        </Form>
      )}
    </Formik>
  );
};