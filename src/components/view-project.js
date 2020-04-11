import React from "react"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

const ViewProject = function(props) {
  console.log({ props })
  return props.data ? (
    <div>
      <div className="single-project" id={props.data.anchor}>
        <div className="row">
          <div className="col s12 m6 center-align single-project-img">
            <img
              src={props.data.logo.file.url}
              alt={props.data.alttext}
              className="img-responsive responsive-img"
            />
          </div>
          <div className="col s12 m6">
            <h3 className="dark-text full-project-title">
              {props.data.header}
            </h3>
            <div className="project__description">
              {documentToReactComponents(props.data.description.json)}
            </div>
            <div className="project__information">
              <ul>
                <li>
                  <span className="bold-text dark-text">Date: </span>
                  {props.data.date}
                </li>
                <li>
                  <span className="bold-text dark-text">Keywords: </span>
                  {props.data.keywords}
                </li>
                <li>
                  <span className="bold-text dark-text">Client: </span>
                  {props.data.client}
                </li>
                <li>
                  <span className="bold-text dark-text">Live View: </span>
                  <a
                    href={props.data.liveView}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {props.data.liveView}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null
}

export default ViewProject
