import { Circles } from '../../components/Circle/Circles'
import { Container } from '../../components/Container/Container'
import { Footer } from '../../components/Footer/Footer'
import { Header } from '../../components/Header/Header'
import { ContactForm } from '../../components/form/Form'
import './Main.scss'

export const Main = () => {
  return (
    <>
      <Header/>
        <main>
          <section className="info">
            <div className='info__wrapper'>
              <Container>
              <div className="info__content">
                <h1 className='info__title'>
                  <span>Lorem ipsum</span> dolor sit <br/> amet consectetur <span>adipiscing</span>
                </h1>
                <div className='info__lists'>
                  <p className='info__text'>At vero eos et accusamus et iusto odio dignissimos ducimus!</p>
                  <ul className='info__list'>
                    <li className="info__item">- Totam rem aperiam eaque ipsa</li>
                    <li className="info__item">- Sit voluptatem accusantium doloremque laudantium
                    </li>
                    <li className="info__item">- Sed ut perspiciatis, unde omnis iste natus error
                    </li>
                  </ul>
                </div>
                <div className='info__buttons'>
                  <button className="info__button first-button">заказать</button>
                  <button className="info__button">подробнее</button>
                </div>
              </div>
              </Container>
              </div>
          </section>

          <section>
            <div className='order'>
              <Container>
              <div className='order__content'>
                <div className='order__top'>
                  <h2 className='order__title'>
                    оформление <span>заказа</span>
                  </h2>
                  <p className='order__info'>Перед заполнением формы ознакомьтесь с нашей схемой работы!</p>
                </div>
                <div className='order__scheme'>
                  <Circles/>
                </div>
                <ContactForm/>
              </div>
              </Container>
              </div>
          </section>
        </main>
      <Footer/>
    </>
  )
}