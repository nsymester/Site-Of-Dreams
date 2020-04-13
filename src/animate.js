function animate(elem) {
  let top = 0
  function frame() {
    top++ // update parameters
    elem.style.top = top + "px" // show frame
    if (top === 100)
      // check finish condition
      clearInterval(id)
  }
  let id = setInterval(frame, 10) // draw every 10ms
}
