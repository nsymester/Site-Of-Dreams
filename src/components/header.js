import React from "react"
import { Link } from "gatsby"

import navigationStyles from "../styles/navigation.module.scss"

const Header = () => {
  return (
    <header>
      {/* Include Menu Partial */}
      <div className="navbar-fixed">
        <nav className="nav">
          <div className="nav-wrapper blue">
            <div className="container">
              <Link
                to="/#"
                data-target="nav-mobile"
                className="sidenav-trigger show-on-small"
              >
                <i className="material-icons">menu</i>
              </Link>
              <ul className="nav__main center hide-on-med-and-down">
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#home"
                    title="Home"
                  >
                    Home
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#about"
                    title="About Section"
                  >
                    About
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#skills"
                    title="Skills Section"
                  >
                    Skills
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#experience"
                    title="Experience Section"
                  >
                    Experience
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#projects"
                    title="Projects Section"
                  >
                    Projects
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/#contact"
                    title="Contact Section"
                  >
                    Contact Me
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    className={navigationStyles.nav__link}
                    to="/blog"
                    title="Blog Page"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <ul className="sidenav show-on-small-and-down" id="nav-mobile">
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#home"
              title="Home"
            >
              Home
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#about"
              title="About Section"
            >
              About
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#skills"
              title="Skills Section"
            >
              Skills
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#experience"
              title="Experience Section"
            >
              Experience
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#projects"
              title="Projects Section"
            >
              Projects
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/#contact"
              title="Contact Section"
            >
              Contact Me
            </Link>
          </li>
          <li className="nav__item">
            <Link
              className={navigationStyles.nav__link}
              to="/blog"
              title="Blog Page"
            >
              Blog
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
