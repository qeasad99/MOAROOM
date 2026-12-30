import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Chatbot() {
    const [julmun, setJulmun] = useState(""); //사용자가 질문저장
    const [msg, setMsg] = useState(["안녕하세요! 무엇을 도와드릴까요?"]); //대화내용 저장
    const [faq, setFaq] = useState([]); //firebase에서 가지고 온 질문, 답변 저장

    //firebase에 담긴 질문,내용을 가지고 오는 함수
    const getFaqs = async () => {
        const result = await getDocs(collection(db, "faqs"));
        // console.log(result);
        const data = result.docs.map((doc) => {
            // console.log(doc);

            return doc.data();
        });
        setFaq(data)


    };

    useEffect(() => {
        getFaqs();
    }, []);

    //질문전송
    const send = () => {
        // console.log("질문전송");

        setJulmun(""); // 인풋창 초기화
        //질문에 맞는 답변 찾기
        const found = faq.find((item) => {

            return julmun.includes(item.question);

        });
        console.log(found);


        //답변

        const answer = found ? found.answer : "죄송합니다. 문의하신 내용에 대한 답변을 찾지 못했습니다. 더 자세한 상담을 원하시면 고객센터로 문의해 주세요.";
        console.log(answer);


        //대화내용을 추가

        console.log(msg);

        const newMsg = [...msg]
        newMsg.push(`Q : ${julmun}`)//질문
        newMsg.push(`A : ${answer}`)//답

        setMsg(newMsg)



    };


    return (
        <>
            <div className="title">
                <p>쇼핑몰 문의하기</p>
                <p>MOAROOM을 찾아주셔서 감사합니다</p>
            </div>

            {/* 
            <div>대화내용</div> */}
            <div className="chat-box">
                {msg.map((item, index) => {
                    return (
                        <div
                            key={index}
                            className={index === 0 ? "bot-msg" : index % 2 === 1 ? "user-msg" : "bot-msg"}
                        >
                            {item}
                        </div>
                    );
                })}
            </div>
            <div className="chat-input">
                <textarea
                    value={julmun}
                    onChange={(e) => setJulmun(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            send();
                        }
                    }}
                    placeholder="질문을 입력하세요"
                />
                <button onClick={send} className="send">전송</button>
            </div>

        </>
    );
}
export default Chatbot;
