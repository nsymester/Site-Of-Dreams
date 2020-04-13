# Site Of Dreams

ref: [Gatsby JS- The Great Gatsby Bootcamp](https://www.youtube.com/watch?v=8t0vNu2fCCM)

## 1. Setup gatsby without `gatsby new`

You can find the details in the following link [Setting up gatsby without gatsby new](https://www.gatsbyjs.org/docs/setting-up-gatsby-without-gatsby-new/)

## 2. Working with Gatsby Pages

Modify the default index.js file by replacing the existing with:

```javascript
import React from "react"

const IndexPage = () => {
  return (
    <div>
      <h1>My Name is Neil Symester</h1>
      <h2>Front End Web Developer, I build sites of dreams</h2>
    </div>
  )
}

export default IndexPage
```

Gatsby looks in the `src` file to see which files its should render.

`index.js` is the default page.

Add a Blog page.

```bash
$ cd src/pages
$ touch blog.js
```

add the following:

```javascript
import React from "react"

const BlogPage = () => {
  return (
    <div>
      <h1>Blog page</h1>
      <h2>Post will show up here later on</h2>
    </div>
  )
}

export default BlogPage
```

## 3. Link between pages

add the following to the top of `index.js`

```javascript
import {Link} from gatsby;
```

Then add the following where you want the link to appear:

```javascript
<p>
  Find out what I've been getting up to on my <Link to="/blog">blog</Link>
</p>
```

## 4. Creating Shared Page Components

1. Setup a header component

```bash
$ mkdir components
$ cd components
$ touch header.js
```

add the following:

```javascript
import React from "react"

const Header = () => {
  return (
    <header>
      <h1>Neil Symester</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to="/">Skills</Link>
          </li>
          <li>
            <Link to="/">Experience</Link>
          </li>
          <li>
            <Link to="/">Projects</Link>
          </li>
          <li>
            <Link to="/">Contact Me</Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
```

## 5. Creating Gatsby Page Layouts

```bash
$ cd src/components
$ touch layout.js
```

add the following:

```javascript
import React from "react"

import Header from "../components/header"

const Layout = props => {
  return (
    <div>
      <Header />
      {props.children}
    </div>
  )
}

export default Layout
```

change index.js and blog.js to include the Layput component

```javascript
import Layout from "../components/layout";

const IndexPage = () => {
  return (
    <Layout>
        {/* Add contents of the page */}
    </Layout>;
    )
};
```

All these pages are powered by the layout

## 6. Styling Gatsby Projects

```bash
$ cd src
$ mkdir styles
$ cd styles
$ touch index.css
```

add the following:

```css
* {
  color: red;
}
```

import this file in `src/components/layout.js`

### Install css preprocessor plugin

You can find plugins for gatsby in the [Plugin library](https://www.gatsby.org/plugins)

install and configure `gatsby-plugin-sass`

```bash
$ npm i -S node-sass gatsby-plugin-sass
```

include the plugin in `./gatsby.config.js` file

```bash
$ touch gatsby.config.js
```

add the following:

```javascript
module.exports = {
  plugins: ["gatsby-plugin-sass"],
}
```

## 7. Styling Gatsby with CSS Modules

rename `<component>.css` and `<component>.scss` file to `<component>.module.css` and `<component>.module.scss` respectively

and then in the `<component>.js` file replace `import "../styles/<component>.css"` with `import <component>Styles from "../styles/<component>.css"`

## 8. Gatsby Data with GraphQL

Go to https://www.gatsbyjs.org/ and scroll to "How Gatsby works" to see how gtsby works

1.1 Create Site metadata

Update `src/compopnents/about-me.js` by importing 2 more libraries frome gatsby

```javascript
import { Link, graphql, useStaticQuery } from "gatsby"
```

add the following just before the return value in `src/component/about-me.js`

```javascript
const data = useStaticQuery(graphql`
  query {
    site {
      siteMetadata {
        author
      }
    }
  }
`)
```

and then inject `{data.site.siteMetadata.author}` into the jsx by replacing my name. `Neil Symester` with it

## 9. Gatsby Playground

GraphQL Playground IDE, an alternative to exploring the GraphQL api.

Modify environment

Add the following library to make it cross os compatible

```bash
npm i -D env-cmd
```

modify the develop script in package.json

```json
"develop": "env-cmd .env.development gatsby develop"
```

`env-cmd .env.development` loads the environment in

`gatsby develop` runs the server

Refresh `localhost:8000/___graphql`to see a completely new interface.

## 10. Sourcing Content from the File System

Create posts.

Each post has;

- front matter

```markdown
---
title: "The Great Gatsby Bootcamp"
date: "2019-05-23"
---
```

- content

```markdown
I just launched a new bootcamp!

### Topics Covered

1. Gatsby
2. GraphQL
3. React
```

Tell gatsby we're sourcing content from an external source.

Go over to https://www.gatsbyjs.org/plugins

and search for source-filesystem

shutdown server

```bash
npm i gatsby-source-filesystem
```

now add reference to gatsby-config.js to access raw files

```json
plugins: [
    ...,
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "src",
        path: `${__dirname}/src/`,
      },
    },
]
```

edges - form pagination

in playground run:

```json
query {
    allFile{
    edges{
      node{
          name
        extension
        dir
      }
    }
  }
}
```

we can see all files including the markdown files we want to transform

## 11. Working with Markdown Posts

to transform markdown install

shut down server

```bash
npm i gatsby-transformer-remark
```

remark is a standalone library for passing markdown files

we're using a gatsby plugin to run the library behind the scenes

now add reference to gatsby-config.js

```javascript
plugins: ["gatsby-transformer-remark"]
```

to get all markdown files.

in playground:

```javascript
query {
  allMarkdownRemark{
    edges{
      node{
        id
        frontmatter{
          title
          date
        }
        html
        excerpt
      }
    }
  }
}
```

add the following to the `src/pages/blog.js`

before the return block add:

```javascript
const data = useStaticQuery(
  graphql`
    query {
      allMarkdownRemark {
        edges {
          node {
            id
            frontmatter {
              title
              date
            }
          }
        }
      }
    }
  `
)
```

in the return block add:

```javascript
<ol>
  {data.allMarkdownRemark.edges.map(edge => {
    return (
      <li key={edge.node.id}>
        <h2>{edge.node.frontmatter.title}</h2>
        <p>{edge.node.frontmatter.date}</p>
      </li>
    )
  })}
</ol>
```

## 12. Generating Slugs for Posts

What we will be doing:

- Goal 1 - Generate a slug for each post

  - gatsby.md -> gatsby -> /blog/gatsby or /gatsby

- Goal 2 - Generate the blog post page template

- Goal 3 - Generate a new page for each plate using Goals 1 & 2

### Goal 1 - Generate a slug for each post

Create file: `gatsby-node.js`in the root directory

Go to https://www.gatsbyjs.org/docs/api-reference

Looking for Gatsby Node APIs

Look for onCreateNode

(Node is a data structure for storing your gatsby data)

```javascript
module.exports.onCreateNode = ({ node, actions }) => {
  const { createNodeField } = actions
  // Transform the new node here and create a new node or
  // create a new node field.
}
```

We need just the file name of a path.

We can use the nodejs built in module `path`

Go to: https://nodejs.org/dist/latest-v10.x/docs/api/path.html

...and we're looking for `path.basename(path[,ext])`

to do the following:

```javascript
path.basename("/foo/bar/baz/asdf/quux.html")
// Returns: 'quux.html'

path.basename("/foo/bar/baz/asdf/quux.html", ".html")
// Returns: 'quux'

const slug = path.basename(node.fileAbsolutePath, ".md")
```

to create the slug by creating a node field

```javascript
createNodeField({
  node,
  name: "slug",
  value: slug,
})
```

## 13. Dynamically Generating Pages

### Goal 2 - Generate the blog post page template

create `src/templates`folder

create in there `blog.js`

add the following:

```javascript
import React from "react"

import Layout from "../components/layout"

const Blog = () => {
  return <Layout>This is the blog template</Layout>
}

export default Blog
```

### Goal 3 - Generate a new page for each plate using Goals 1 & 2

within createPages we need to:

1. Get path to template

2. Get markdown data

3. Create new pages

### Challenge 7

Goal: Link to blog posts

1. Fetch the slug fo rthe posts

2. Use slug to generatea link to the post pages

3. Test your work!

## 14. Rendering Post Data in Blog Template

use `playground` to get data by slug

```javascript
 query($slug: String) {
    markdownRemark(fileAbsolutePath: { eq: $slug }) {
      frontmatter {
        title
        date
      }
      html
    }
  }
```

passing in

```javascript
{
  "slug": "/sdx/site-of-dreams/src/posts/gastby.md"
}
```

returns

```javascript
{
  "data": {
    "markdownRemark": {
      "frontmatter": {
        "title": "The Great Gatsby Bootcamp"
      }
    }
  }
}
```

## 15. Adding Images to Posts

get images from `links.mead.io/grasspic`

Do the following so that gatsby can show the image

run

```bash
npm i gatsby-plugin-sharp
```

this allows us to use the sharp library n the gatsby site

used for working with and processing images

a dependency of the other plugins

```bash
npm i gatsby-remark-images
```

allows us to view images in our markdown posts when they are processed with remark

used for processing images inside remark

```bash
npm i gatsby-remark-relative-images
```

allows us to source images relative to the markdown file

## 16. Getting Started with Contentful

Go to [https://www.contentful.com/](https://www.contentful.com/) and open a free account

Content Model is the structure

E.g:

- Title
- Body
- Footer

Content uses the Content Model to display the content

E.g:

- Title [This is contentful]

- Body [Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus ducimus quam aperiam sed ullam, nam cupiditate similique commodi mollitia, esse delectus aliquam odio cumque natus et! Cupiditate possimus nulla facilis.]

-Footer [Created by SD 2020]

click explore content model

we're not going to use the example project

from the menu click (top left)

click `+ Create space` (a new project)

fill in the project name

and you're creating an empty space

Content model tab -

- Create content type

  - Title - Text

  - Slug - Text

  - Published Date - Date & time

  - Body - Rict text

- Click save

We can now create content based off of the content model

Content tab -

- Click on Content

- click on "Add Blog post"

- fill in details

- click publish

- click content tab, you should now see it on the content page

- create another blog post

To get access to this using Gatsby we need to setup a gatsby plugin

on [https://www.gatsbyjs.org/plugins/](https://www.gatsbyjs.org/plugins/) search for `contentful`

we're looking for `gatsby-source-contentful`

for other cms's, we would look for `gatsby-source-...`.

e.g.: wordpress - `gatsby-source-wordpress`

install the plugin

```bash
npm install --save gatsby-source-contentful
```

add the new plugin into the `gatsby-config.js` file

because it's going to have options we set it up using `resolve`

```json
{
    resolve: 'gatsby-source-contentful',
    options: {
        spaceId: ''
        accessToken: ''
    }
}
```

To get these details we go over to the Contentful Web App, click on

`settings -> API key`

Click on the `Example Key 1` which was already created for us.

There we'll see the

- Space ID

- Content Delivery API - access token

to stop these values sneaking into our code we'll use environment variables, setup in `.env.development`

start server

head over to `playground`to take a look at the new queries we have access to.

Click on `docs`and you'll see the new queries.

```json
query {
  allContentfulBlogPost {
    edges {
      node {
        title
        slug
        publishedDate
      }
    }
  }
}
```

## 17. Rendering Contentful Posts

Format date usung the [https://momentjs.com](https://momentjs.com) format. Go to Docs -> Display

### Challenge 8

Goal: Render Contenful Posts

1. Swap out the markdown query with the contentful query

2. Update the component to render the new data

   1. Don't worry if the link links to a non-existant page

3. Test your work!

### #18 Dynamic Pages from Contentful

to be render rich content use the following:

```bash
npm i @contentful/rich-text-react-renderer
```

this takes json data and spits out react components

### #19 404 Pages and React Helmet

For the 404 page this will show another page.

But in production code it will show the 404 page

To work with the header of a document use `Helmet`

Go over to https://www.gatsbyjs.org/plugins

and search for `helmet`

```bash
npm i gatsby-plugin-react-helmet react-helmet
```

swap out the favicon from the static directory

## other

1.2 Setup head component

```bash
$ cd src/components
$ touch head.js
```

### Add images

add the following to the component

```javascript
import ttFlag from "../assets/images/tt-flag.jpg"
```

to add the image to the markup

```javascript
<img src={ttFlag} alt="Trinidad flag" />
```

## Troubleshooting

**Problem**
ERROR #98123 WEBPACK

Generating development JavaScript bundle failed

Unexpected token (1:5)

File: src/styles/index.scss:1:5

failed Building development bundle - 2.622s

**Solution**
Do the following:

```bash
gatsby new <project-name-temp>
```

copy across your existing code to the above folder
