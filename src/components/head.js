import React from "react"
import { Helmet } from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"

const Head = ({ title }) => {
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          keywords
          copyright
          author
        }
      }
    }
  `)
  return (
    <Helmet
      title={`${title} ${title ? " | " : ""} ${data.site.siteMetadata.title}`}
    >
      <meta
        name="description"
        content={`${data.site.siteMetadata.description}`}
      />
      <meta name="keywords" content={`${data.site.siteMetadata.keywords}`} />
      <meta name="author" content={`${data.site.siteMetadata.author}`} />
      <meta name="copyright" content={`${data.site.siteMetadata.copyright}`} />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700"
        type="text/css"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
      />
    </Helmet>
  )
}

export default Head
