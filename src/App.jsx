import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

import { Container, Nav, Navbar } from 'react-bootstrap';
import { Routes, Route, Link } from "react-router-dom"

import ProductAll from './com/ProductAll';
import Kitchen from './com/Kitchen';
import Lighting from './com/Lighting';






function App() {


    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark" className='nav'>
                <Container>
                    <Navbar.Brand as={Link} to="/" className="logo">
                        <img src="/img/logo2.png" alt="모아룸 로고" />
                        MOAROOM
                    </Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/Kitchen" >Kitchen</Nav.Link>
                        <Nav.Link as={Link} to="/Lighting">Lighting</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>

            <Routes>
                <Route path="/" element={<ProductAll />}></Route >
                <Route path="/Kitchen" element={<Kitchen />}></Route>
                <Route path="/Lighting" element={<Lighting />}></Route>
            </Routes>


        </>
    )
}

export default App
