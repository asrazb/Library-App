import React, { useState } from 'react'
import { books as bookData } from '../constants/mockData'
import BookCard from './BookCard'
import LikedBooks from './LikedBooks'

import Styles from './Books.module.css'
import SearchBox from './SearchBox'

function Books() {

  const [books, setBooks] = useState(bookData);
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState([]);

  const handlelikedList = (book, status) => {
    if (status) {
      const newLikedList = liked.filter((liked) => liked.id !== book.id);
      setLiked(newLikedList);
    }
    else {
      setLiked((liked) => [...liked, book]);
    }
  }

  const searchHandler = () => {
    if (search) {
      const newBooks = bookData.filter((book) => book.title.toLowerCase().includes(search));
      setBooks(newBooks);
    }
    else {
      setBooks(bookData);
    }

  }

  return (
    <>
      <SearchBox search={search} setSearch={setSearch} searchHandler={searchHandler} />
      <div className={Styles.container}>
        <div className={Styles.cards}>
          {books.map((book) =>
          (
            <>
              <BookCard key={book.id} data={book} handlelikedList={handlelikedList} />
            </>
          )
          )}
        </div>
        <div>
          {!!liked.length &&
            <div className={Styles.favorite}>
              <h4>Favorites</h4>
              {liked.map(book => <LikedBooks key={book.id} data={book} />)}
            </div>
          }
        </div>
      </div>
    </>
  )
}

export default Books