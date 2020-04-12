import React, { useState, useEffect, useRef } from "react"
import { Link } from "gatsby"
import cx from "classnames" // Optional classname helper library

import { useOnClickOutside } from "../hooks"

import navigationStyles from "../styles/navigation.module.scss"

// @ref: https://stackoverflow.com/questions/43441856/reactjs-how-to-scroll-to-an-element
const scrollToRef = ref =>
  window.scrollTo({
    top: ref.offsetTop,
    behavior: "smooth",
  })

const menuItems = [
  {
    name: "Home",
    link: "/#home",
    title: "Home",
  },
  {
    name: "About",
    link: "/#about",
    title: "About Section",
  },
  {
    name: "Skills",
    link: "/#skills",
    title: "Skills Section",
  },
  {
    name: "Experience",
    link: "/#experience",
    title: "Experience Section",
  },
  {
    name: "Projects",
    link: "/#projects",
    title: "Projects Section",
  },
  {
    name: "Contact Me",
    link: "/#contact",
    title: "Contact Section",
  },
  {
    name: "Blog",
    link: "/blog",
    title: "Blog Section",
  },
]

const Header = () => {
  // let pageBody = document.querySelector("html, body")

  const [open, setOpen] = useState(false)
  const node = useRef()
  useOnClickOutside(node, () => setOpen(false))

  // @ref: https://scotch.io/tutorials/5-ways-to-convert-react-class-components-to-functional-components-w-react-hooks#toc-class-with-state-and-componentdidmount
  const [navLinks, setNavLinks] = useState(null)
  useEffect(() => {
    setNavLinks(document.querySelectorAll(".nav .nav__item .nav__link"))
  }, [])

  let slide = open
    ? { transform: `translateX(0)` }
    : { transform: `translateX(-100%)` }
  // function animate(elem) {
  //   let top = 0
  //   function frame() {
  //     top++ // update parameters
  //     elem.style.top = top + "px" // show frame
  //     if (top === 100)
  //       // check finish condition
  //       clearInterval(id)
  //   }
  //   let id = setInterval(frame, 10) // draw every 10ms
  // }

  // Each instance of this component has a cache of click handlers
  // that are unique to it.
  let clickHandlers = {}

  // Generate and/or return a click handler,
  // given a unique identifier.
  // @ref https://medium.com/@Charles_Stover/cache-your-react-event-listeners-to-improve-performance-14f635a62e15
  function getClickHandler(key) {
    // If no click handler exists for this unique identifier, create one.
    if (!Object.prototype.hasOwnProperty.call(clickHandlers, key)) {
      clickHandlers[key] = evt => {
        if (
          window.location.pathname.replace(/^\//, "") ===
            evt.target.pathname.replace(/^\//, "") &&
          window.location.hostname === evt.target.hostname &&
          evt.target.hash.replace(/#/, "")
        ) {
          let targetId = document.querySelector(evt.target.hash)
          let targetAnchor = document.querySelector(
            `[name=${evt.target.hash.slice(1)}]`
          )
          let target = targetId.id.length
            ? targetId
            : targetAnchor.length
            ? targetAnchor
            : false

          if (target) {
            // let targetOffset = target.offsetTop - 50
            scrollToRef(target)
            if (window.history.pushState) {
              window.history.pushState(null, null, evt.target.hash)
            } else {
              window.location.hash = evt.target.hash
            }
            console.log({ navLinks })
            navLinks.forEach(navLink => {
              navLink.classList.remove("active")
            })
            evt.target.classList.add("active")
          }
          evt.preventDefault()
        }
      }
    }
    return clickHandlers[key]
  }

  return (
    <header>
      {/* Include Menu Partial */}
      <div className="navbar-fixed">
        <nav className="nav">
          <div className="nav-wrapper blue">
            <div className="container">
              <a
                href="/#"
                data-target="nav-mobile"
                className="sidenav-trigger show-on-small"
                ref={node}
                open={open}
                onClick={() => setOpen(!open)}
              >
                <i className="material-icons">menu</i>
              </a>
              <ul className="nav__main center hide-on-med-and-down">
                {menuItems.map(menuItem => (
                  <li className="nav__item" key={menuItem.link}>
                    <Link
                      className={cx("nav__link", navigationStyles.nav__link)}
                      to={menuItem.link}
                      title={menuItem.title}
                      onClick={getClickHandler(menuItem.title)}
                    >
                      {menuItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <ul
          className="sidenav show-on-small-and-down"
          id="nav-mobile"
          open={open}
          style={slide}
        >
          {menuItems.map(menuItem => (
            <li className="nav__item" key={menuItem.link}>
              <Link
                className={cx("nav__link", navigationStyles.nav__link)}
                to={menuItem.link}
                title={menuItem.title}
                onClick={getClickHandler(menuItem.title)}
              >
                {menuItem.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Header
