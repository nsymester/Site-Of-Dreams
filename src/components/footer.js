import React from "react"
import { Helmet } from "react-helmet"
import { graphql, useStaticQuery } from "gatsby" // withPrefix,
// import $ from "jQuery"

import footerStyles from "./footer.module.scss"

const Footer = () => {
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
    <footer className={footerStyles.footer}>
      <p>Created by {data.site.siteMetadata.author}, &copy; 2020</p>
      <Helmet>
        {/* <script
          src={withPrefix("js/jquery.js")}
          type="text/javascript"
        ></script>
        <script
          src={withPrefix("js/materialize.js")}
          type="text/javascript"
        ></script> */}
        {/* <script
          src={withPrefix("js/bundle.js")}
          type="text/javascript"
        ></script> */}
      </Helmet>
    </footer>
  )
}

export default Footer
