
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareInstagram, faYoutube, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

import { Container, Nav, Navbar } from 'react-bootstrap';
import { Routes, Route, Link } from "react-router-dom"

import ProductAll from './com/ProductAll';
import Kitchen from './com/Kitchen';
import Lighting from './com/Lighting';
import Detail from './com/Detail';









function App() {


    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark" className='nav' sticky="top">
                <Container>
                    <Navbar.Brand as={Link} to="/" className="logo">
                        <img src="/img/logo5.png" alt="모아룸 로고" />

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
                <Route path="/product/:id" element={<Detail />} />

            </Routes>

            <footer>
                <ul className="maintxt">
                    <li>
                        <p>DESIGN YOUR OWN MOMENT.
                        </p>
                        <p>공간을 채우는 작은 선택이 일상의 분위기를 바꿉니다.</p>

                    </li>

                    <ul className='info'>
                        <li>
                            <p>ABOUT US
                            </p>
                            <p>브랜드 소개</p>
                            <p>브랜드 철학</p>

                        </li>
                        <li>
                            <p>OUR ITEMS
                            </p>
                            <p>조명 컬렉션</p>
                            <p>키친 컬렉션</p>
                        </li>
                        <li>
                            <p>GET IN TOUCH
                            </p>
                            <p>고객센터</p>
                            <p>이용 안내</p>
                        </li>
                    </ul>

                </ul>
                <div className='icon'>
                    <p>© 2026 MOAROOM. ALL RIGHTS RESERVED.</p>
                    <ul className='sns'>
                        <li>
                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                                <FontAwesomeIcon icon={faSquareInstagram} />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                                <FontAwesomeIcon icon={faYoutube} />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                                <FontAwesomeIcon icon={faFacebookF} />
                            </a>
                        </li>
                    </ul>
                </div>
            </footer>


        </>
    )
}

export default App
