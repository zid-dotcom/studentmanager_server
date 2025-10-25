import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
  <>
   <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI6QEOoLXKCM3mmfeD8XRM3-5DCRfOIsX5Xw&s"
              width="60"
              height="60"
              className="d-inline-block align-top"
            />{' '}
            student manager
            
          </Navbar.Brand>
        </Container>
        <Link to={'/add'}>
        <button className='btn btn-info m-3'>Add students+</button>
        </Link>

      </Navbar>
  
  </>
  )
}

export default Header
