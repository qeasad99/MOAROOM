import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck } from '@fortawesome/free-solid-svg-icons'


function Card({ item }) {

    const hasDiscount = item.originalPrice > item.price;
    const rate = Math.round((1 - item.price / item.originalPrice) * 100);

    return (
        <li>
            <Link to={`/product/${item.id}`} className="card-link">

                <div className="img-box">
                    <img src={item.img} alt={item.title} />
                </div>
                <p>{item.title}</p>
                <p>{item.content}</p>
                <p className="price-row">
                    <strong>{item.price.toLocaleString()}<small>원</small></strong>
                    {hasDiscount && (
                        <>
                            <del>{item.originalPrice.toLocaleString()}원</del>
                            <span className="rate">{rate}%</span>
                        </>
                    )}
                </p>

                <p className="delivery"><FontAwesomeIcon icon={faTruck} />배송비 3,000원</p>
            </Link>
        </li>

    )
}

export default Card;

