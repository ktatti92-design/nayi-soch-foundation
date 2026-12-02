
import {
  Link,
  NavLink,
  useLocation,
} from 'react-router-dom'

import {
  Heart,
  Menu,
  X,
  ArrowUpRight,
  Leaf,
  BookOpen,
  PawPrint,
  Droplets,
} from 'lucide-react'

import {
  useState,
  useEffect,
  useRef,
} from 'react'

import { organisation } from './content'


// ============================================================
// HEADER COMPONENT
// Responsive desktop and mobile navigation
// ============================================================

export function Header() {

  const [open, setOpen] = useState(false)

  const menuRef = useRef(null)

  const location = useLocation()


  // Navigation links

  const links = [
    ['About', '/about'],
    ['Our Missions', '/missions'],
    ['Gaushala', '/gaushala'],
    ['Transparency', '/transparency'],
    ['Get Involved', '/get-involved'],
  ]


  // Close menu

  const closeMenu = () => {
    setOpen(false)
  }


  // Toggle menu

  const toggleMenu = () => {
    setOpen(previous => !previous)
  }


  // Automatically close menu after navigation

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])


  // Close menu when clicking outside

  useEffect(() => {

    function handleOutsideClick(event) {

      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false)
      }

    }

    document.addEventListener(
      'mousedown',
      handleOutsideClick
    )

    document.addEventListener(
      'touchstart',
      handleOutsideClick
    )

    return () => {

      document.removeEventListener(
        'mousedown',
        handleOutsideClick
      )

      document.removeEventListener(
        'touchstart',
        handleOutsideClick
      )

    }

  }, [])


  // Close menu with Escape key

  useEffect(() => {

    function handleEscape(event) {

      if (event.key === 'Escape') {
        setOpen(false)
      }

    }

    document.addEventListener(
      'keydown',
      handleEscape
    )

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape
      )
    }

  }, [])


  // Close mobile menu when returning to desktop size

  useEffect(() => {

    function handleResize() {

      if (window.innerWidth > 900) {
        setOpen(false)
      }

    }

    window.addEventListener(
      'resize',
      handleResize
    )

    return () => {
      window.removeEventListener(
        'resize',
        handleResize
      )
    }

  }, [])


  return (

    <header className="site-header">

      <div
        className="container nav-wrap"
        ref={menuRef}
      >

        {/* BRAND LOGO */}

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >

          <span className="brand-mark">
            <Leaf size={23} />
          </span>

          <span className="brand-text">

            <b>
              Nayi Soch Ki Nayi Udaan
            </b>

            <small>
              FOUNDATION
            </small>

          </span>

        </Link>


        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={
            open
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={open}
          aria-controls="main-navigation"
        >

          {open ? (
            <X size={27} />
          ) : (
            <Menu size={27} />
          )}

        </button>


        {/* NAVIGATION LINKS */}

        <nav
          id="main-navigation"
          className={
            open
              ? 'nav-links open'
              : 'nav-links'
          }
          aria-hidden={
            window.innerWidth <= 900
              ? !open
              : undefined
          }
        >

          {links.map(([label, path]) => (

            <NavLink
              key={path}
              to={path}
              end
              onClick={closeMenu}
              tabIndex={
                window.innerWidth <= 900 && !open
                  ? -1
                  : 0
              }
              className={({ isActive }) =>

                isActive
                  ? 'active'
                  : ''

              }
            >

              {label}

            </NavLink>

          ))}


          {/* DONATE BUTTON */}

          <Link
            className="btn btn-small"
            to="/donate"
            onClick={closeMenu}
            tabIndex={
              window.innerWidth <= 900 && !open
                ? -1
                : 0
            }
          >

            <Heart size={16} />

            Donate

            <ArrowUpRight size={15} />

          </Link>

        </nav>

      </div>

    </header>

  )

}



// ============================================================
// FOOTER COMPONENT
// ============================================================

export function Footer() {

  return (

    <footer className="footer">

      <div className="container footer-grid">


        {/* FOUNDATION INFORMATION */}

        <div>

          <Link
            to="/"
            className="brand brand-light"
          >

            <span className="brand-mark">
              <Leaf />
            </span>

            <span>

              <b>
                Nayi Soch Ki Nayi Udaan
              </b>

              <small>
                FOUNDATION
              </small>

            </span>

          </Link>


          <p className="footer-copy">

            A New Thought. A Better Tomorrow.

            Working towards education, cleaner rivers
            and compassionate animal care.

          </p>

        </div>



        {/* EXPLORE LINKS */}

        <div>

          <h4>
            Explore
          </h4>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/missions">
            Our Missions
          </Link>

          <Link to="/gaushala">
            Gaushala
          </Link>

          <Link to="/transparency">
            Transparency
          </Link>

          <Link to="/get-involved">
            Get Involved
          </Link>

        </div>



        {/* SUPPORT LINKS */}

        <div>

          <h4>
            Support
          </h4>

          <Link to="/donate">
            Donate
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <Link to="/privacy">
            Privacy Policy
          </Link>

          <Link to="/terms">
            Terms & Conditions
          </Link>

        </div>



        {/* REGISTERED OFFICE */}

        <div>

          <h4>
            Registered Office
          </h4>

          <p>
            {organisation.registeredOffice}
          </p>

          <p className="muted-light">
            Registration No. 652 of 2025
          </p>

        </div>


      </div>


      {/* FOOTER BOTTOM */}

      <div className="container footer-bottom">

        <span>
          © {new Date().getFullYear()} {organisation.name}.
          All rights reserved.
        </span>

        <span>
          Built around transparency, dignity and service.
        </span>

      </div>

    </footer>

  )

}



// ============================================================
// PAGE INTRO COMPONENT
// ============================================================

export function PageIntro({
  eyebrow,
  title,
  description
}) {

  return (

    <section className="page-intro">

      <div className="container">

        <span className="eyebrow">
          {eyebrow}
        </span>

        <h1>
          {title}
        </h1>

        <p>
          {description}
        </p>

      </div>

    </section>

  )

}



// ============================================================
// SECTION TITLE COMPONENT
// ============================================================

export function SectionTitle({
  eyebrow,
  title,
  text,
  centered = false
}) {

  return (

    <div
      className={
        centered
          ? 'section-title centered'
          : 'section-title'
      }
    >

      {eyebrow && (

        <span className="eyebrow">
          {eyebrow}
        </span>

      )}

      <h2>
        {title}
      </h2>

      {text && (

        <p>
          {text}
        </p>

      )}

    </div>

  )

}



// ============================================================
// MISSION ICON COMPONENT
// ============================================================

export function MissionIcon({ slug }) {

  if (slug === 'education') {
    return <BookOpen />
  }

  if (slug === 'river-cleanliness') {
    return <Droplets />
  }

  return <PawPrint />

}
