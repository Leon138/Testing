import { useState } from 'react';
import {Link} from 'react-router';
import {Container} from '../Container/Container';
import { getImage } from '../../utils/images';
import './Header.scss'


export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className='header'>
      <Container>
        <div className="header__content">
          <a className='header__logo' href='#'>
            <img src={getImage('logo.png')} alt="лого" className='header__logo__img'/>
          </a>
          <button className={`burger ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
            <span className="burger__line"></span>
            <span className="burger__line"></span>
            <span className="burger__line"></span>
          </button>
          <nav className={`menu ${isMenuOpen ? 'open' : ''}`}>
            <ul className="menu__list">
              <li className="menu__item">
                <Link className="menu__link" to='#'>бизнес</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to='#'>о нас</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to='#'>цены</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to='#'>оформить заказ</Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}