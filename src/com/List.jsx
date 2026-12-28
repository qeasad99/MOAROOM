
import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
    collection,
    onSnapshot,
    orderBy,
    query,
    doc,
    deleteDoc
} from "firebase/firestore";
import { Button } from "react-bootstrap";

function List() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const q = query(
            collection(db, "posts"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setPosts(data);
        });

        return () => unsubscribe();
    }, []);

    const del = async (id) => {
        await deleteDoc(doc(db, "posts", id));
    };

    return (
        <>
            <div className="posts">
                <h2>Community Posts</h2>

                {posts.map((post) => (
                    <div className="post-item" key={post.id}>
                        <h3>{post.title}</h3>

                        <h3>{post.content}</h3>

                        <h3>
                            {post.createdAt?.toDate().toLocaleString("ko-KR", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </h3>

                        <Button
                            variant="outline-warning"
                            size="sm"
                            onClick={() => del(post.id)}
                        >
                            삭제
                        </Button>
                    </div>
                ))}
            </div>
        </>
    );
}

export default List;
