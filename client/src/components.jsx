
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
// RESPONSIVE HEADER
// ============================================================

export function Header() {

  const [open, setOpen] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  const headerRef = useRef(null);

  const location = useLocation();


  // NAVIGATION LINKS

  const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Our Missions', '/missions'],
  ['Gaushala', '/gaushala'],
  ['Transparency', '/transparency'],
  ['Get Involved', '/get-involved'],
];


  // CHECK SCREEN SIZE

  useEffect(() => {

    const mediaQuery = window.matchMedia(
      '(max-width: 900px)'
    );

    const updateScreen = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateScreen();

    mediaQuery.addEventListener(
      'change',
      updateScreen
    );

    return () => {
      mediaQuery.removeEventListener(
        'change',
        updateScreen
      );
    };

  }, []);


  // CLOSE MENU AFTER NAVIGATION

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);


  // CLOSE MENU WHEN CLICKING OUTSIDE

  useEffect(() => {

    const handleOutsideClick = (event) => {

      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }

    };

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );
    };

  }, []);


  // CLOSE MENU WITH ESCAPE

  useEffect(() => {

    const handleEscape = (event) => {

      if (event.key === 'Escape') {
        setOpen(false);
      }

    };

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };

  }, []);


  // TOGGLE MENU

  const toggleMenu = () => {
    setOpen(previous => !previous);
  };


  // CLOSE MENU

  const closeMenu = () => {
    setOpen(false);
  };


  // IMPORTANT:
  // On mobile, completely remove the navigation from
  // the DOM when the menu is closed.

  const showNavigation = !isMobile || open;


  return (

    <header
      className="site-header"
      ref={headerRef}
    >

      <div className="container nav-wrap">


        {/* LOGO */}

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >

          <span className="brand-mark">
            <Leaf size={25} />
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


        {/* MOBILE HAMBURGER */}

        <button
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={
            open
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={open}
          aria-controls="main-navigation"
        >

          {open ? (
            <X size={29} />
          ) : (
            <Menu size={29} />
          )}

        </button>


        {/* NAVIGATION */}

        {showNavigation && (

          <nav
            id="main-navigation"
            className={
              isMobile
                ? 'nav-links open'
                : 'nav-links'
            }
          >

            {links.map(([label, path]) => (

              <NavLink
                key={path}
                to={path}
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'active' : ''
                }
              >

                {label}

              </NavLink>

            ))}


            {/* DONATE */}

            <Link
              className="btn btn-small"
              to="/donate"
              onClick={closeMenu}
            >

              <Heart size={18} />

              Donate

              <ArrowUpRight size={15} />

            </Link>

          </nav>

        )}

      </div>

    </header>

  );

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
