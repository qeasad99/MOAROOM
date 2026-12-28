import data from "../data";
import Card from "./Card";
import { useState } from "react";
import Button from "react-bootstrap/Button";

function Best() {

    const [menu, setMenu] = useState("주간");
    const menuList = ["실시간", "일간", "주간", "월간"];
    const bestList = {
        실시간: [21, 22, 23, 24],
        일간: [1, 3, 7, 15],
        주간: [5, 7, 14, 19],
        월간: [5, 8, 11, 18],

    };

    const bestItem = data.filter((items) => {



        return bestList[menu].includes(items.id);
    });

    return (
        <>
            <div className="bestmenu">
                <h2>BEST</h2>
                <h3>{menu} 베스트</h3>
                <div className="menu">
                    {menuList.map((item) => (
                        <Button variant="secondary" key={item} onClick={() => setMenu(item)}>
                            {item}
                        </Button>
                    ))}
                </div>
            </div>

            <ul className="wrap">
                {bestItem.map((item) => (
                    <Card key={item.id} item={item} />
                ))}
            </ul>
        </>
    )
} export default Best;