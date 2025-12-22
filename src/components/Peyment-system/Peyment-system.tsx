import { getImage } from '../../utils/images';
import { IItem } from '../../types/item'
import './Peyment-system.scss'


const paymentSystem: Array<IItem> = [
  {
    image: getImage('qiwiwallet.png'),
    text: 'QIWI wallet'
  },
  {
    image: getImage('yandexmoney.png'),
    text: 'Yandex Money'
  },
  {
    image: getImage('webmoney.png'),
    text: 'Web Money'
  }
]

export const PeymentSystem = () => {
  return (
    <div className='system-wrapper'>
      {paymentSystem.map((item, index) => (
        <div key={index} className='system'>
          <img className='system__img' src={item.image} alt={item.text}/>
          <p className='system__text'>{item.text}</p>
        </div>
      ))}
    </div>
  )
}