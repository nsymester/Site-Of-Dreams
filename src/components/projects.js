import React from "react"
import { graphql, useStaticQuery } from "gatsby"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

// import { node } from "prop-types"

let options

const Projects = () => {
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
            options = {
              // override how specific node types are rendered
              renderNode: {
                text: node => {
                  const title = node.data.value
                  const body = node.data.value
                  return (
                    <div className="project__text">
                      <h5>{title}</h5>
                      <p>{body}</p>
                    </div>
                  )
                },
              },
            }

            return (
              <div className="col s6 m4 l3 project__item" key={edge.node.id}>
                <a
                  href="projects-overview.html"
                  className="project__link clearfix"
                  data-action="/#project-two"
                >
                  <div className="project">
                    <img
                      className="project__image responsive-img"
                      src={edge.node.logo.file.url}
                      alt="Avatar"
                    />
                    <div className="project__overlay">
                      {documentToReactComponents(
                        edge.node.description.json,
                        options
                      )}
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
      ></div>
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
