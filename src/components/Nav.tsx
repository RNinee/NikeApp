import headerLogo from '../assets/images/header-logo.svg'
import hamburger from '../assets/icons/hamburger.svg'
import { navLinks } from '../constants'

const Nav = () => {
  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img src={headerLogo} alt="Logo" width={130} height={29} />
        </a>
        <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat leading-normal text-lg text-slate-gray"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-30">
          <a
            href="/login"
            className="font-montserrat rounded-full px-4 py-2 border text-lg leading-normal text-gray-700 max-lg:hidden"
          >
            Login/Sign Up
          </a>
          <div className="hidden max-lg:block">
            <img src={hamburger} alt="hamburger" width={25} height={25} />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Nav
