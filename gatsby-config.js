module.exports = {
  pathPrefix: "/Site-Of-Dreams",
  siteMetadata: {
    title: "Neil Symester's Portfolio",
    author: "Neil Symester",
    description:
      "My Name is Neil Symester, Front End Web Developer, I build sites of dreams",
    keywords:
      "HTML, CSS, Accessibility, JavaScript, MySQL, PHP, Web Development, jQuery, PSD2HTML",
    copyright: "copyright (c) 2011-2018 Neil Symester",
  },
  plugins: [
    "gatsby-plugin-react-helmet",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "src",
        path: `${__dirname}/src/`,
      },
    },
    "gatsby-plugin-sass",
    {
      resolve: "gatsby-transformer-remark",
      options: {
        plugins: [
          "gatsby-remark-relative-images",
          {
            resolve: "gatsby-remark-images",
            options: {
              maxWidth: 750,
              linkImagesToOriginal: false,
            },
          },
        ],
      },
    },
    "gatsby-plugin-sharp",
    {
      resolve: "gatsby-source-contentful",
      options: {
        spaceId: process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
      },
    },
  ],
}
