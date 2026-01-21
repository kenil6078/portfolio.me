import React from 'react'
import './nav.scss'
import DateTime from './DateTime'

const Nav = () => {
  return (
    <nav>
          <div className="left">
                    <div className="apple-icon">
                              <img src="../mac-icon/Apple-white.png" alt="" />
                    </div>
                    <div className="nav-item">
                              <p>Kenil Portfolio</p>
                    </div>
                    <div className="nav-item">
                              <p>File</p>
                    </div>
                    <div className="nav-item">
                              <p>Window</p>
                    </div>
                    <div className="nav-item">
                              <p>Terminal</p>
                    </div>
          </div>
          <div className="right">
                    <div className="nav-icon">
                              <img src="./mac-icon/wifi-white.png" alt="" />
                    </div>
                     <div className="nav-icon">
                              <img src="./mac-icon/search-white.png" alt="" />
                    </div>
                     <div className="nav-icon">
                              <img src="./mac-icon/dark.png" alt="" />
                    </div>
                    <div className="nav-item">
                              <DateTime />
                    </div>
          </div>
    </nav>
  )
}

export default Nav