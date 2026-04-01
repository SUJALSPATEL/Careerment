import { useState, useEffect } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { FiSearch } from 'react-icons/fi'
import styles from './SearchBar.module.css'

const SearchBar = ({ onSearch, placeholder = "Search by company or role..." }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  useEffect(() => {
    onSearch(debouncedSearchTerm)
  }, [debouncedSearchTerm, onSearch])

  return (
    <div className={styles.searchContainer}>
      <FiSearch className={styles.icon} />
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={styles.input}
      />
    </div>
  )
}

export default SearchBar
