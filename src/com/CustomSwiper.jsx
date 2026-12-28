
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles.css';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useNavigate } from "react-router-dom";

function CustomSwiper({ images }) {
    const navigate = useNavigate();
    return (
        <Swiper
            spaceBetween={30}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            loop={true}
            modules={[Navigation, Pagination, Autoplay]}
            className="mySwiper"
        >
            {images.map((item, index) => (
                <SwiperSlide key={index}>
                    <img
                        src={item.img}
                        alt={item.alt}
                        onClick={() => navigate(`/product/${item.id}`)}
                        style={{ cursor: "pointer" }}
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default CustomSwiper;
