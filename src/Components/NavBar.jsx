import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import '../CSS/NavBar.css'; 

function NavBar() {
  return (
    <Navbar className="custom-navbar" data-bs-theme="light" expand="lg">
      <Container className="custom-navbar-container">
        <img
          src="/logo.png"
          alt="Logo"
          className="navbar-logo"
        />
        <Navbar.Brand href="#home" className="navbar-brand">
          Julie Obias
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

       
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav>
            {['Resume', 'Personal', 'Project'].map((text, idx) => (
              <Nav.Link
                href={`#${text.toLowerCase()}`}
                key={idx}
                className="nav-link button-hover"
              >
                {text}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
