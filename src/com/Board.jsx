
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

function Board() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert("제목과 내용을 모두 입력해주세요.");
            return;
        }

        try {
            const docRef = await addDoc(collection(db, "posts"), {
                title: title.trim(),
                content: content.trim(),
                createdAt: new Date(),
            });

            console.log("게시글 저장 성공:", docRef.id);

            setTitle("");
            setContent("");
        } catch (error) {
            console.error("게시글 저장 실패:", error);
            alert("게시글 저장에 실패했습니다.");
        }
    };

    return (
        <>
            <div className="QAbg">
                <h2 className="QA">MOAROOM COMMUNITY</h2></div>

            <h2 className="QAtitle">Community</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>제목</Form.Label>
                    <Form.Control
                        type="text"
                        required
                        placeholder="제목을 입력해주세요"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onFocus={() => setTitle("")}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>내용</Form.Label>
                    <Form.Control
                        as="textarea"
                        required
                        rows={3}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onFocus={() => setContent("")}
                    />
                </Form.Group>

                <Button variant="secondary" type="submit" className="postbutton">
                    New Post
                </Button>
            </Form>
        </>
    );
}

export default Board;
