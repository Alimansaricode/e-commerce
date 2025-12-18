import React from 'react'
import './Nav.css'

function Nav() {
  return (
    <div className='alim'>
      <div className='text-red-500'>ALIM ANSARI</div>
      <div>
        <li>Home</li>
        <li>Skill</li>
        <li>Projict</li>
        <li>Contact</li>
      </div>
      <div>
        <div class="social-icons">
                <a href="#"><i class="fa-brands fa-linkedin"></i></a>
                <a href="#"><i class="fa-brands fa-github"></i></a>
                <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="#"><i class="fa-brands fa-instagram"></i></a>
            </div>
      </div>
    </div>
  )
}

export default Nav
