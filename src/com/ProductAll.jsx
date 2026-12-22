import { useState } from "react";
import data from '../data';
import Card from "./Card";
import CustomSwiper from "./CustomSwiper";


import '../styles.css';





function ProductAll() {

    const [category, setCategory] = useState("All");
    const list = category === "All"
        ? data
        : data.filter((item) => item.category === category);


    return (
        <>
            <div className='txt'>
                <h2>따뜻함을 모으는 방, MOAROOM</h2>
                <p>작은 물건 하나로 달라지는 공간</p></div>
            <CustomSwiper
                images={[
                    { img: "/img/img5.avif", alt: "무드 조명" },
                    { img: "/img/img2.jpg", alt: "데일리 머그컵" },
                    { img: "/img/img6.avif", alt: "오벌 파스타 접시" }
                ]}
            />


            <h2>전체 상품</h2>
            <div className="category">
                <button onClick={() => setCategory("All")}>All</button>
                <button onClick={() => setCategory("Kitchen")}>Kitchen</button>
                <button onClick={() => setCategory("Lighting")}>Lighting</button>
            </div>
            <ul className="product-list">
                {list.map((item) => (
                    <Card key={item.id} item={item} />
                ))}
            </ul>

            {/* <ul className="product-list">
                {Card.map((item) => (
                    <li key={item.id}>
                        <img src={item.img} alt={item.title} />
                        <h3>{item.title}</h3>
                        <p>{item.content}</p>
                        <strong>{item.price.toLocaleString()}원</strong>
                    </li>
                ))}
            </ul> */}

        </>
    )
}
export default ProductAll;