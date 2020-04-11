import React, { useState, useEffect } from "react" //
import { graphql, useStaticQuery } from "gatsby"
import $ from "jquery"

import ViewProject from "./view-project"

const Projects = () => {
  // cacheDOM
  // @ref: https://scotch.io/tutorials/5-ways-to-convert-react-class-components-to-functional-components-w-react-hooks#toc-class-with-state-and-componentdidmount
  const [dataProjectGalleryView, setDataProjectGalleryView] = useState(null)
  const [dataProjectItem, setDataProjectItem] = useState(null)
  const [preLoader, setPreLoader] = useState(null)
  const [backButton, setbackButton] = useState(null)
  const [backBtn, setbackBtn] = useState(null)
  const [dataAnimate, setDataAnimate] = useState(null)
  const [projectData, setProjectData] = useState(null)

  useEffect(() => {
    setDataProjectGalleryView($("#project-gallery-view"))
    setDataProjectItem($("#project-item"))
    setPreLoader($("#loader"))
    setbackButton($("#back-button"))
    setbackBtn($(".back-btn"))
    setDataAnimate($("[data-animate]"))
  }, [])

  /**
   * view a project
   *
   * @var  {[type]}
   */
  const viewProject = function(evt, data) {
    evt.preventDefault()

    backButton.click(returnToGallery)

    dataProjectItem.animate(
      { marginLeft: "-120%" },
      { duration: 400, queue: false }
    )
    dataProjectItem.fadeOut(400)

    setTimeout(function() {
      preLoader.show()
    }, 400)

    setTimeout(function() {
      setProjectData(data.node)
      preLoader.hide()
      dataProjectGalleryView.fadeIn(600)
      backBtn.show().fadeIn(600)
    }, 800)
  }

  /**
   * return to gallery of projects
   *
   * @param   {object}  evt  event that takes place in the DOM
   *
   */
  function returnToGallery(evt) {
    evt.preventDefault()

    dataAnimate.each(function() {
      $(this).addClass($(this).attr("data-animate"))
    })

    dataProjectGalleryView.fadeOut(400)

    setTimeout(function() {
      dataProjectItem.animate(
        { marginLeft: "0" },
        { duration: 400, queue: false }
      )
      dataProjectItem.fadeIn(400)
      backBtn.hide()
    }, 400)

    setTimeout(function() {
      dataProjectItem
        .find(".fadeInRight, .fadeInLeft, .fadeInUp, .fadeInDown")
        .removeClass("fadeInRight")
        .removeClass("fadeInLeft")
        .removeClass("fadeInUp")
        .removeClass("fadeInDown")
    }, 1500)
  }

  const data = useStaticQuery(graphql`
    query {
      allContentfulProject {
        edges {
          node {
            id
            title
            logo {
              file {
                url
              }
            }
            altText
            header
            summary
            anchor
            date
            keywords
            client
            liveView
            description {
              json
            }
          }
        }
      }
    }
  `)

  return (
    <section className="section scrollspy" id="projects">
      <h2 className="section__title">
        03 Projects<i className="material-icons">view_list</i>
      </h2>
      <div id="loader" style={{ display: "none" }}>
        <div className="loader-icon"></div>
      </div>
      <div className="project screenshots" id="project-item">
        <div className="row">
          {data.allContentfulProject.edges.map(edge => {
            return (
              <div className="col s6 m4 l3 project__item" key={edge.node.id}>
                <a
                  href="projects-overview.html"
                  className="project__link clearfix"
                  data-action="/#project-two"
                  onClick={evt => viewProject(evt, edge)}
                >
                  <div className="project">
                    <img
                      className="project__image responsive-img"
                      src={edge.node.logo.file.url}
                      alt="Avatar"
                    />
                    <div className="project__overlay">
                      <h5>{edge.node.header}</h5>
                      <p>{edge.node.summary}</p>
                    </div>
                  </div>
                </a>
              </div>
            )
          })}
        </div>
      </div>
      <div
        className="sa-project-gallery-view"
        id="project-gallery-view"
        style={{ display: "none" }}
      >
        <ViewProject data={projectData} />
      </div>
      <div className="back-btn">
        <div className="input-field col s6 offset-s4 offset-m5">
          <button
            id="back-button"
            type="submit"
            className="waves-effect waves-light blue btn"
          >
            <i className="material-icons">arrow_back</i>Go Back
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects
