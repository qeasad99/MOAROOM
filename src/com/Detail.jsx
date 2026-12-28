
import { useParams, Link } from "react-router-dom";
import data from "../data";
import info from "../info";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-solid-svg-icons";

import { Button, Dropdown } from "react-bootstrap";
import { useState } from "react";

function Detail() {
    // 1. 상태 관리
    const [color, setColor] = useState("색상선택");
    const [qty, setQty] = useState(1);
    const [dis, setDis] = useState(false);

    // 2. 상품 정보 가져오기
    const { id } = useParams();
    const item = data.find((p) => p.id === Number(id));

    // 3. 상품이 없을 때 예외 처리
    if (!item) return <p>상품을 찾을 수 없어요.</p>;

    // 4. 가격 계산
    const price = item.price;
    const total = price * qty;

    // 5. 옵션 선택 함수
    const selectOption = (option) => {
        setColor(option);
        setDis(true);
        setQty(1);
    };

    // 6. 초기화 함수
    const resetOption = () => {
        setQty(1);
        setColor("색상선택");
        setDis(false);
    };

    return (
        <div className="detail">
            <img src={item.img} alt={item.title} />

            <div className="detail-info">
                <h2>{item.title}</h2>
                <p>{item.content}</p>

                {/* 상품 가격 */}
                <h3 className="original-price">
                    {item.originalPrice.toLocaleString()}원
                </h3>

                <h3 className="sale-price">{item.price.toLocaleString()}원</h3>
                <p>배송비 3,000원</p>

                <Link to="/" className="more">
                    목록으로 ▶
                </Link>

                {/* 적립 / 혜택 / 배송 정보 */}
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
                            <p className="point">
                                <FontAwesomeIcon icon={faTruck} />
                                {info.ship} {info.ship2}
                            </p>
                        </li>
                        <li>
                            <p>{info.ship3}</p>
                            <p>{info.ship4}</p>
                            <p>{info.ship5}</p>
                        </li>
                    </ul>
                </div>

                {/* 세부 옵션 선택 */}
                <h3>
                    세부 옵션 선택 <span>(필수)</span>
                </h3>
                {/* 옵션 드롭다운 */}
                <Dropdown>
                    <Dropdown.Toggle variant="warning" id="dropdown-basic">
                        {item.category === "Lighting"
                            ? "조명 옵션 선택"
                            : "키친 옵션 선택"}
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                        {item.category === "Lighting" ? (
                            <>
                                <Dropdown.Item onClick={() => selectOption("전구색")}>
                                    전구색
                                </Dropdown.Item>

                                <Dropdown.Item onClick={() => selectOption("주백색")}>
                                    주백색
                                </Dropdown.Item>

                                <Dropdown.Item onClick={() => selectOption("주광색")}>
                                    주광색
                                </Dropdown.Item>
                            </>
                        ) : (
                            <>
                                <Dropdown.Item onClick={() => selectOption("화이트")}>
                                    화이트
                                </Dropdown.Item>

                                <Dropdown.Item onClick={() => selectOption("블랙")}>
                                    블랙
                                </Dropdown.Item>

                                <Dropdown.Item onClick={() => selectOption("베이지")}>
                                    베이지
                                </Dropdown.Item>
                            </>
                        )}
                    </Dropdown.Menu>
                </Dropdown>

                {/* 수량 및 가격 기능 */}
                <div
                    className={dis ? "wrap2 on" : "wrap2"}
                    style={{ display: dis ? "block" : "none" }}
                >
                    <div className="price1">

                        {/* 선택한 옵션 */}
                        <div className="option1">
                            <p>{color}</p>
                        </div>

                        {/* 수량 조절 */}
                        <div className="number">
                            <button
                                onClick={() => setQty(Math.max(1, qty - 1))}
                            >
                                -
                            </button>

                            <span>{qty}</span>

                            <button onClick={() => setQty(qty + 1)}>
                                +
                            </button>

                            <br />

                            <strong>
                                {price.toLocaleString()}원
                            </strong>
                        </div>

                        {/* 총 가격 */}
                        <div className="total">
                            <span>총 {qty}개</span>

                            <br />

                            <strong>
                                총 가격 <span>{total.toLocaleString()}</span>원
                            </strong>
                        </div>

                        {/* 초기화 버튼 */}
                        <button className="reset" onClick={resetOption}>
                            X
                        </button>

                        {/* 구매하기 */}
                        <div className="buy">
                            <Button
                                variant="outline-warning"
                                className="buy_btn"
                                onClick={() => alert("로그인이 필요한 서비스입니다")}
                            >
                                구매하기
                            </Button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Detail;
