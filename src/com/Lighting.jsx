
import CustomSwiper from "./CustomSwiper";
import data from "../data";
import Card from "./Card";
function Lighting() {
    const list = data.filter((item) => item.category === "Lighting");
    const images = [
        { id: 16, img: "/img/img16.avif", alt: "조명 상품 1" },
        { id: 20, img: "/img/img20.jpg", alt: "조명 상품 2" },
        { id: 11, img: "/img/img5.avif", alt: "조명 상품 3" }
    ];

    return (
        <>
            <div className="txt">
                <h2>빛으로 완성하는 공간</h2>
                <p>은은한 분위기를 만드는 조명 아이템</p>
            </div>

            <CustomSwiper images={images} />
            <h2>Lighting</h2>

            <ul className="product-list">
                {list.map((item) => (
                    <Card key={item.id} item={item} />
                ))}
            </ul>
        </>
    );
}

export default Lighting;
