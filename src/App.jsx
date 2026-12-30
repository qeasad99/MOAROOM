
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareInstagram, faYoutube, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { faRobot } from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

import { Container, Nav, Navbar } from 'react-bootstrap';

import { Routes, Route, Link } from "react-router-dom"


import Kitchen from './com/Kitchen';
import Lighting from './com/Lighting';
import Board from './com/Board';
import Detail from './com/Detail';
import List from './com/List';
import Chatbot from './com/Chatbot';

import Best from './com/Best';
import ProductAll, { MainVisual } from './com/ProductAll';
import { useState } from 'react';



function App() {

    const banner = ["/img/poster.png", "/img/poster2.png", "/img/poster3.png"];

    const [randomBanner] = useState(() => {
        const random = Math.floor(Math.random() * banner.length);
        return banner[random];
    });

    const [chat, setChat] = useState(false);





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
                        <Nav.Link as={Link} to="/Board">Q&A</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <MainVisual />
                            <Best />
                            <ProductAll />
                        </>
                    }
                />

                <Route path="/Kitchen" element={<Kitchen />} />
                <Route path="/Lighting" element={<Lighting />} />
                <Route
                    path="/Board"
                    element={
                        <>
                            <Board />
                            <List />
                        </>
                    }
                />
                <Route path="/product/:id" element={<Detail />} />

            </Routes>
            <div className="chat-wrap">
                {chat && <Chatbot setChat={setChat} />}

                <button
                    onClick={() => setChat(!chat)}
                    className="chat-btn"
                >
                    <FontAwesomeIcon icon={faRobot} />
                </button>
            </div>


            <img className="banner" src={randomBanner} alt="배너이미지"></img>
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
