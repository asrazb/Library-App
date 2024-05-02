import React from 'react'

import Styles from './SearchBox.module.css'

function SearchBox({ search, setSearch, searchHandler }) {
    return (
        <div className={Styles.search}>
            <input type='text' placeholder='Search Title' value={search}
                onChange={(e) => setSearch(e.target.value.toLowerCase())} />
            <button onClick={searchHandler}>🔍</button>
        </div>
    )
}

export default SearchBox