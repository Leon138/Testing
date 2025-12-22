import { Link } from 'react-router'
import { PeymentSystem } from '../Peyment-system/Peyment-system'
import { Container } from '../Container/Container'
import { getImage } from '../../utils/images';
import './Footer.scss'

export const Footer = () => {
  return (
    <footer>
      <div className='footer'>
        <Container>
          <div className='footer__container'>
            <div className='license'>
              <p className='license-text'>© 2018 «LOREMIPSUM.NET» Все права защищены.</p>
            </div>    
            <div className='payment-system-wrapper'>
              <PeymentSystem />
            </div>
            <div className='social-links'>
              <Link className='social-links__item' to='#'>
                <img src={getImage('mail.png')} alt="mail" />
                <p className='social-links__text'>info@ipsum228.com</p>
              </Link>
              <Link className='social-links__item' to='#'>
                <img src={getImage('vk.png')} alt="mail" />
                <p className='social-links__text'>Мы вконтакте</p>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}