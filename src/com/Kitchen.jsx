
import CustomSwiper from "./CustomSwiper";
import data from "../data";
import Card from "./Card";

function Kitchen() {
    const list = data.filter((item) => item.category === "Kitchen");
    const images = [
        { id: 3, img: "/img/img8.webp", alt: "키친 상품 1" },
        { id: 5, img: "/img/img6.avif", alt: "키친 상품 2" },
        { id: 6, img: "/img/img9.webp", alt: "키친 상품 3" }
    ];

    return (
        <>
            <div className="txt">
                <h2>주방을 채우는 작은 취향</h2>
                <p>일상에 따뜻함을 더하는 키친 아이템</p>
            </div>

            <CustomSwiper images={images} />

            <h2>Kitchen</h2>

            <ul className="product-list">
                {list.map((item) => (
                    <Card key={item.id} item={item} />
                ))}
            </ul>
        </>
    );
}

export default Kitchen;
