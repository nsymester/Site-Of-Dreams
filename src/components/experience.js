import React from "react"

const Experience = () => {
  return (
    <section className="section scrollspy" id="experience">
      <h2 className="section__title">
        02 Experience<i className="material-icons">work</i>
      </h2>

      <div className="timeline">
        {/* Loops through "images" array */}

        <div className="timeline__container timeline__left">
          <div className="timeline__content">
            <p className="timeline__date">September 2015 - Present</p>
            <h3>Towergate</h3>
            <p className="timeline__position">Front End Developer</p>
            <p className="timeline__summary">
              Currently using ITCSS architecture to modularise the styles for
              the main website,{" "}
              <a
                href="http://www.towergateinsurance.co.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.towergateinsurance.co.uk
              </a>
              , which has a page for each of its 200 products (approx.). I
              continue to build websites, using ITCSS and writing modular
              JavaScript.
            </p>
          </div>
        </div>

        <div className="timeline__container timeline__right">
          <div className="timeline__content">
            <p className="timeline__date">April 2015 - August 2015</p>
            <h3>Pixel Twist (CWM Digital)</h3>
            <p className="timeline__position">Front End Developer</p>
            <p className="timeline__summary">
              Enhanced the user experience for{" "}
              <a
                href="http://www.littleandwild.co.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.littleandwild.co.uk
              </a>{" "}
              by building a WordPress custom toy box decorator plugin. The
              plugin allows the customer to drag and drop and resize images onto
              a box and remove them. It allows them to preview their design and
              then to purchase it through WooCommerce.
            </p>
          </div>
        </div>

        <div className="timeline__container timeline__left">
          <div className="timeline__content">
            <p className="timeline__date">October 2014 - March 2015</p>
            <h3>CWM</h3>
            <p className="timeline__position">Web Developer</p>
            <p className="timeline__summary">
              Working in the city in the Heron Tower, was nice. Built a
              responsive company formation application. Built the front end
              using HTML, CSS and modular jQuery; and for the backend I used
              CodeIgniter. At this point in my career I made a conscious
              decision to concentrate on Front-end development.
            </p>
          </div>
        </div>

        <div className="timeline__container timeline__right">
          <div className="timeline__content">
            <p className="timeline__date">September 2009 - July 2014</p>
            <h3>Private</h3>
            <p className="timeline__position">Web Developer</p>
            <p className="timeline__summary">
              No serious work at this time. Took the time to study. But I still
              had some bits and pieces of web work.
            </p>
          </div>
        </div>

        <div className="timeline__container timeline__left">
          <div className="timeline__content">
            <p className="timeline__date">January 2008 - October 2009</p>
            <h3>E3 Media</h3>
            <p className="timeline__position">Web Developer</p>
            <p className="timeline__summary">
              Got to work for an Agency again. Felt good, had a good mentor when
              it came to front-end build. I got a better understanding of HTML,
              CSS and JavaScript and my first encounter with jQuery.{" "}
            </p>
          </div>
        </div>

        <div className="timeline__container timeline__right">
          <div className="timeline__content">
            <p className="timeline__date">May 2005 - July 2006</p>
            <h3>Parliamentary and Health Service Ombudsman</h3>
            <p className="timeline__position">Web Developer</p>
            <p className="timeline__summary">
              Working at the Parliamentary and Health Service Ombudsman was
              nice, it allowed me to rebuild a website improving my skills in
              HTML, CSS and some JavaScript.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
