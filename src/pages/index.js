import React from "react"

import Head from "../components/head"
import Layout from "../components/layout"
import AboutMe from "../components/about-me"
import Skills from "../components/skills"
import Experience from "../components/experience"
import Projects from "../components/projects"

const IndexPage = () => {
  return (
    <Layout>
      <Head title="" />
      <section className="section scrollspy" id="home"></section>
      <AboutMe />
      <Skills />
      <Experience />
      <Projects />
    </Layout>
  )
}

export default IndexPage
