import { useState } from 'react'
import menu from './data'

const App = () => {
  const [menuItems, setMenuItems] = useState(menu)

  const showAllMenu = () => {
    setMenuItems(menu)
  }

  const showBreakFastMenu = () => {
    const breakFastMenu = menu.filter((item) => item.category === 'breakfast')
    setMenuItems(breakFastMenu)
  }

  const showLunchMenu = () => {
    const lunchMenu = menu.filter((item) => item.category === 'lunch')
    setMenuItems(lunchMenu)
  }

  const showShakeMenu = () => {
    const shakeMenu = menu.filter((item) => item.category === 'shakes')
    setMenuItems(shakeMenu)
  }
  return (
    <section className="menu">
      <div className="title">
        <h2>Our Menu</h2>
        <div className="title-underline"></div>
      </div>

      <div className="btn-container">
        <button className="btn" type="button" onClick={showAllMenu}>
          all
        </button>
        <button className="btn" type="button" onClick={showBreakFastMenu}>
          breakfast
        </button>
        <button className="btn" type="button" onClick={showLunchMenu}>
          lunch
        </button>
        <button className="btn" type="button" onClick={showShakeMenu}>
          shakes
        </button>
      </div>

      <div className="section-center">
        {menuItems.map((menuItem) => {
          const { id, title, price, img, desc } = menuItem
          return (
            <article className="menu-item" key={id}>
              <img src={img} alt={title} className="img" />
              <div className="item-info">
                <header>
                  <h5>{title}</h5>
                  <span className="item-price">{price}</span>
                </header>
                <p className="item-text">{desc}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default App
