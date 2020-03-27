import React from "react"

const ContactMe = () => {
  return (
    <section className="section scrollspy" id="contact">
      <h2 className="section__title">
        04 Contact <i className="material-icons">contacts</i>
      </h2>
      <div className="panel panel-default">
        <div className="panel-body panel-body--form">
          <div className="contact-form">
            <form id="contactForm" action="#" method="post">
              <div
                id="msgSubmit"
                className="msgSubmit center-align fadeInUp animated text-success blue-text hidden"
              ></div>
              <div className="row">
                <div className="input-field col s12 m6">
                  <input
                    type="text"
                    className="validate"
                    id="fullname"
                    name="fullname"
                    required
                    data-error="NEW ERROR MESSAGE"
                  />
                  <label htmlFor="fullname">Full Name *</label>
                </div>
                <div className="input-field col s12 m6">
                  <input
                    type="email"
                    className="validate"
                    id="email"
                    name="email"
                    required
                  />
                  <label htmlFor="email">Email *</label>
                </div>
              </div>
              <div className="row">
                <div className="input-field col s12">
                  <input
                    type="text"
                    className="validate"
                    id="subject"
                    name="subject"
                    required
                  />
                  <label htmlFor="subject">Subject *</label>
                </div>
                <div className="input-field col s12">
                  <textarea
                    id="message"
                    name="message"
                    className="materialize-textarea"
                    required
                    rows="3"
                    spellCheck="true"
                  ></textarea>
                  <label htmlFor="message">Message *</label>
                </div>
                <div>
                  <div className="input-field col s6 offset-s4 offset-m5">
                    <button
                      type="submit"
                      className="form__submit waves-effect waves-light btn blue btn-info"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactMe
