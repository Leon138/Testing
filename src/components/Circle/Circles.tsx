import {IItem} from '../../types/item'
import { getImage } from '../../utils/images';
import './Circles.scss'


export const circles: Array<IItem> = [
  {
    image: getImage('search.png'),
    text: 'Lorem ipsum dolor sit amet',
  },
  {
    image: getImage('percent.png'),
    text: 'Сonsecteturadipiscing elit',
  },
  {
    image: getImage('file.png'),
    text: 'Sed do eiusmod tempor',
  },
  {
    image: getImage('message.png'),
    text: 'Esse cillum dolore eu fugiat',
  },
  {
    image: getImage('money.png'),
    text: 'Excepteur sint occaecat cupidatat non proident',
  }
];

export const Circles = () => {
  return (
    <>
      {circles.map((item, index) => (
        <>
          <div key={index} className='circles'>
            <div className="circles__content">
              {index !== 0 &&
                <>
                  <div className="circles__dot"/>
                  <div className="circles__dot"/>
                  </>
              }
              <div className="circles__container">
                <div className='circles__img'>
                  <img src={item.image} alt={item.text}/>
                </div>
              </div>
              {index < circles.length - 1 &&
                <>
                  <div className="circles__dot"/>
                  <div className="circles__dot"/>
                </>
              }
            </div>
            <p className='circles__text'>{item.text}</p>
            </div>
            {index < circles.length - 1 && <div className="circles__dot circles__dot--center"/>}
        </>
      ))}
    </>
  )
}