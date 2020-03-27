import React from "react"
import { Link } from "gatsby"
import Header from "../components/header"
import ContactMe from "../components/contact-me"
import Footer from "../components/footer"

import "../styles/materialize.css"
import "../styles/index.scss"

const Layout = props => {
  return (
    <main>
      <Header />
      <div className="container">
        {props.children}
        <ContactMe />
        <p>
          Find out what I've been getting up to on my&nbsp;
          <Link to="/blog">blog</Link>
        </p>

        <p>
          You can reach me on
          <a
            href="https://twitter.com/@siteofdreams"
            target="_blank"
            rel="noopener noreferrer"
          >
            &nbsp;twitter
          </a>
        </p>
        <Footer />
      </div>
    </main>
  )
}

export default Layout
