import React from "react"

const Skills = () => {
  return (
    <section className="section scrollspy" id="skills">
      <h2 className="section__title">
        01 Skills<i className="material-icons">settings</i>
      </h2>
      <div className="panel panel-default blue white-text">
        <div className="panel-body">
          <div className="row">
            <div className="col s12 m6">
              <div className="row">
                {/*people skills" or "interpersonal skills, soft skills relate to the way you relate to and interact with other people. */}
                <div className="col s2 skills__icon">
                  <i className="material-icons">person</i>
                </div>
                <div className="col s10">
                  <h3>Soft Skills </h3>
                  {/*Loops through "images" array */}

                  <p>Communication</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "80%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Team Work</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "95%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Creativity</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "80%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Dedication</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>
                </div>
              </div>
              {/*//.row */}

              <div className="row">
                {/*Hard skills are teachable abilities or skill sets that are easy to quantify*/}
                <div className="col s2 skills__icon">
                  <i className="material-icons">person</i>
                </div>
                <div className="col s10">
                  <h3>Hard Skills </h3>
                  {/*Loops through "images" array */}

                  <p>Adobe Photoshop</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "70%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>WordPress</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Git</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "65%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Umbraco CMS</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "55%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>
                </div>
              </div>
              {/*//.row */}
            </div>
            {/*//.col .s6 */}
            <div className="col s12 m6">
              <div className="row">
                <div className="col s2 skills__icon">
                  <i className="material-icons">build</i>
                </div>
                <div className="col s10">
                  <h3>Programming Languages, Libraries &amp; Frameworks</h3>
                  {/*Loops through "images" array */}

                  <p>JavaScript</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>HTML</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "95%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>CSS</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "90%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>jQuery</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>Bootstrap</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>SASS</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "85%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>C#</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "65%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>

                  <p>PHP</p>
                  <div className="progress">
                    <div className="determinate white" style={{ width: "65%" }}>
                      <i className="material-icons">lens</i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*//.col .s6 */}
          </div>
          {/*//.row */}
        </div>
        {/*//.panel-body */}
      </div>
      {/*//.panel */}
    </section>
  )
}

export default Skills
