import { useParams, Link } from "react-router-dom";
import data from '../data';
import info from "../info";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck } from '@fortawesome/free-solid-svg-icons'


import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';


// console.log(data);

function Detail() {
    const { id } = useParams();
    // console.log(id);
    const item = data.find((p) => p.id === Number(id));

    if (!item) return <p>상품을 찾을 수 없어요.</p>;

    return (

        <div className="detail">

            <img src={item.img} alt={item.title}></img>
            <div className="detail-info">

                <h2>{item.title}</h2>
                <p>{item.content}</p>
                <h3>{item.price.toLocaleString()}원</h3>
                <p>배송비 3,000원</p>
                <Link to="/" className="more">목록으로 ▶</Link>


                <div className="info">
                    <ul>
                        <li>적립</li>
                        <li>
                            <p className="point">{info.point}</p>
                            <p>{info.membership}</p>
                        </li>
                    </ul>
                    <ul>
                        <li>혜택</li>
                        <li>
                            <p>{info.benefit}</p>
                        </li>
                    </ul>
                    <ul>
                        <li>배송</li>
                        <li>
                            <p className="point"><FontAwesomeIcon icon={faTruck}></FontAwesomeIcon>{info.ship} {info.ship2}</p>
                        </li>
                        <li>
                            <p>{info.ship3}</p>
                            <p>{info.ship4}</p>
                            <p>{info.ship5}</p>
                        </li>
                    </ul>
                </div>
                <h3>세부 옵션 선택 <span>(필수)</span></h3>
                {item.category === "Lighting" ? (
                    <DropdownButton id="dropdown-light" title="조명 옵션 선택" variant="warning">
                        <Dropdown.Item href="#/action-1">전구색</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">주백색</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">주광색</Dropdown.Item>
                    </DropdownButton>) : item.category === "Kitchen" ? (
                        <DropdownButton id="dropdown-kitchen" title="키친 옵션 선택" variant="warning">
                            <Dropdown.Item href="#/action-1">화이트</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">블랙</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">베이지</Dropdown.Item>
                        </DropdownButton>) : null}

            </div>



        </div>



    )
}
export default Detail;