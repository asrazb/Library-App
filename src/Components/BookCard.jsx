import React, { useState } from 'react'
import styles from './BookCard.module.css'

import { IoHeart } from "react-icons/io5";

function BookCard({ data, handlelikedList }) {
    const { title, author, image, language, pages } = data;

    const [like, setLike] = useState(false);

    const likeHandler = () => {
        handlelikedList(data, like);
        setLike((like) => !like);
    }

    return (
        <div className={styles.card}>
            <img src={image} alt={title} />

            <div className={styles.info}>
                <h3>{title}</h3>
                <p>{author}</p>

                <div>
                    <span>{language}</span>
                    <span>{pages} pages</span>
                </div>
            </div>
            <button onClick={likeHandler}>
                <IoHeart color={like ? 'red' : 'white' } fontSize="1.8rem"/>
            </button>

        </div>
    )
}

export default BookCard