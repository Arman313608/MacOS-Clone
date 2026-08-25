import React from 'react'
import "./dock.scss"
const Dock = () => {


  return (

    <footer className="dock">
        <div className="icon github"><img src="/doc-icons/github.svg" width="48" height="48" alt="" /></div>
        <div className="icon calendar"><img src="/doc-icons/calendar.svg" width="48" height="48" alt="" /></div>
        <div className="icon cli"><img src="/doc-icons/cli.svg" width="48" height="48" alt="" /></div>
        <div className="icon link"><img src="/doc-icons/link.svg" width="48" height="48" alt="" /></div>
        <div className="icon mail"><img src="/doc-icons/mail.svg" width="48" height="48" alt="" /></div>
        <div className="icon note"><img src="/doc-icons/note.svg" width="48" height="48" alt="" /></div>
        <div className="icon spotify"><img src="/doc-icons/Spotify.svg" width="48" height="48" alt="" /></div>
        <div className="icon pdf"><img src="/doc-icons/pdf.svg" width="48" height="48" alt="" /></div>
        
    </footer>
  )
}

export default Dock