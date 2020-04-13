import React from "react" // , { useState, useEffect }

// const ContactMe = () => {
class ContactMe extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      newUser: {
        fullname: "",
        email: "",
        subject: "",
        message: "",
      },
    }

    this.msgSubmit = React.createRef()
    this.formSubmit = React.createRef()

    this.handleFormChange = this.handleFormChange.bind(this)
    this.handleClearForm = this.handleClearForm.bind(this)
    this.handleFormSubmit = this.handleFormSubmit.bind(this)
    this.handleInputFocus = this.handleInputFocus.bind(this)
    this.handleInputBlur = this.handleInputBlur.bind(this)
  }

  handleFormChange(evt) {
    const target = evt.target
    const value = target.value
    const name = target.name

    console.log({ value, name })

    this.setState(
      prevState => {
        return {
          newUser: {
            ...prevState.newUser,
            [name]: value,
          },
        }
      },
      () => console.log(this.state.newUser)
    )
  }

  // cacheDOM
  // @ref: https://scotch.io/tutorials/5-ways-to-convert-react-class-components-to-functional-components-w-react-hooks#toc-class-with-state-and-componentdidmount
  // const [msgSubmit, setMsgSubmit] = useState(null)
  // const [formSubmit, setFormSubmit] = useState(null)

  // useEffect(() => {
  //   setMsgSubmit($(".msgSubmit"))
  //   setFormSubmit($(".form__submit"))
  // }, [])

  handleFormSubmit(evt) {
    evt.preventDefault()
    let userData = this.state.newUser

    console.log({ userData })

    this.formSubmit.current.classList.add("disabled")
    this.formSubmit.current.setAttribute("disabled", "disabled")

    fetch("https://siteofdreams.co.uk/api/objects/create", {
      method: "POST",
      body: JSON.stringify(userData),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then(response => {
        response.json().then(data => {
          this.msgSubmit.current.innerHTML = "Message Sent!"
          this.msgSubmit.current.classList.add("h3")
          this.msgSubmit.current.classList.remove("hidden")
          this.clearForm()
          console.log("Successful: ", { data })
        })
      })
      .catch(error => {
        console.error("Error: ", { error })
        this.formSubmit.current.classList.remove("disabled")
        this.formSubmit.current.setAttribute("disabled", "")
      })
  }

  clearForm() {
    this.setState({
      newUser: {
        fullname: "",
        email: "",
        subject: "",
        message: "",
      },
    })
  }

  handleInputFocus(evt) {
    evt.preventDefault()
    evt.target.nextSibling.classList.add("active")
  }

  handleInputBlur(evt) {
    evt.preventDefault()
    if (this.state.newUser[evt.target.name].length === 0) {
      evt.target.nextSibling.classList.remove("active")
    }
  }

  render() {
    return (
      <section className="section scrollspy" id="contact">
        <h2 className="section__title">
          04 Contact <i className="material-icons">contacts</i>
        </h2>
        <div className="panel panel-default">
          <div className="panel-body panel-body--form">
            <div className="contact-form">
              <form
                id="contactForm"
                action="#"
                method="post"
                onSubmit={this.handleFormSubmit}
              >
                <div
                  id="msgSubmit"
                  className="msgSubmit center-align fadeInUp animated text-success blue-text hidden"
                  ref={this.msgSubmit}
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
                      defaultValue={this.state.newUser.fullname}
                      onChange={this.handleFormChange}
                      onFocus={this.handleInputFocus}
                      onBlur={this.handleInputBlur}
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
                      defaultValue={this.state.newUser.email}
                      onChange={this.handleFormChange}
                      onFocus={this.handleInputFocus}
                      onBlur={this.handleInputBlur}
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
                      defaultValue={this.state.newUser.subject}
                      onChange={this.handleFormChange}
                      onFocus={this.handleInputFocus}
                      onBlur={this.handleInputBlur}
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
                      defaultValue={this.state.newUser.message}
                      onChange={this.handleFormChange}
                      onFocus={this.handleInputFocus}
                      onBlur={this.handleInputBlur}
                    ></textarea>
                    <label htmlFor="message">Message *</label>
                  </div>
                  <div>
                    <div className="input-field col s6 offset-s4 offset-m5">
                      <button
                        type="submit"
                        className="form__submit waves-effect waves-light btn blue btn-info"
                        ref={this.formSubmit}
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
}

export default ContactMe
