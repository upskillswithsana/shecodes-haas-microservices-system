/**********************************************************************************************************
 * @file        NavBar.jsx
 * @description Navigation bar component using React-Bootstrap, displaying links based on user login state.
 *              Supports dynamic tabs for Project Mode and Resource Mode without dropdowns.
 * @team        SheCodes-Hub (MSITM'26 @ McComb School of Business, UT Austin)
 * @created     2025-07-26
 * @version     v1.1.0
 **********************************************************************************************************/
import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { LinkContainer } from "react-router-bootstrap";

const NavBar = ({ isLoggedIn, setIsLoggedIn, navbarMode, currentProjectId }) => {

  return (
    <Navbar
      expand="lg"
      className="shadow-sm"
      style={{ backgroundColor: "#4B0082", minHeight: "12vh" }}
      variant="dark"
    >
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>Hardware Resource Management Portal</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto">
            {/* Always visible */}
            <Nav.Link as={NavLink} to="/about" end>
              About
            </Nav.Link>

            {isLoggedIn && navbarMode === "project" && (
              <>
                <Nav.Link as={NavLink} to="/createproject" end>
                  Create Project
                </Nav.Link>
                <Nav.Link as={NavLink} to="/projectoverview" end>
                  Project Overview
                </Nav.Link>
                <Nav.Link as={NavLink} to="/explorebrand" end>
                  Explore Brands
                </Nav.Link>
              </>
            )}

            {isLoggedIn && navbarMode === "resource" && (
              <Nav.Link as={NavLink} to={`/resource?projectid=${currentProjectId}`} end>
                Resource Management
              </Nav.Link>
            )}

            {isLoggedIn && (
              <Nav.Link as={NavLink} to="/about" onClick={() => setIsLoggedIn(false)} end>
                Sign Out
              </Nav.Link>
            )}

            {!isLoggedIn && (
              <>
                <Nav.Link as={NavLink} to="/login" end>
                  Sign In
                </Nav.Link>
                <Nav.Link as={NavLink} to="/signup" end>
                  Sign Up
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
