/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
// src/components/PageLayout.js
import React from 'react';
import { Navbar, Container } from 'react-bootstrap';
import './PageLayout.css'; // Import the custom CSS file


function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <Navbar className="custom-navbar"  variant="dark">
        <Container fluid>
          <Navbar.Brand className="custom-brand">Machine Issue Reporting</Navbar.Brand>
        </Container>
      </Navbar>
      <main className='main-layout-content'>{children}</main>
      <footer className="custom-footer bg-dark text-white text-center py-3">
        &copy; {new Date().getFullYear()} Machine Issue Reporting
      </footer>
    </div>
  );
}

export default PageLayout;
