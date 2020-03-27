import React from "react"
import { Link, graphql, useStaticQuery } from "gatsby"

import ttFlag from "../assets/images/tt-flag.jpg"

const AboutMe = () => {
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          author
        }
      }
    }
  `)
  return (
    <section className="section about scrollspy" id="about">
      <div className="panel panel-default">
        <div className="panel-body">
          <div className="profile-pic">
            <img src={ttFlag} alt="" className="circle responsive-img" />
          </div>
          <div className="intro-content">
            <h2>I'm {data.site.siteMetadata.author}</h2>
            <span>Front End Web Developer</span>
            <p>I build sites of dreams.</p>
            <div className="input-field">
              <Link
                to="/#contact"
                className="btn wave-effect waves-light btn-info blue"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
