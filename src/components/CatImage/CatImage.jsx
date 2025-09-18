import { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './CatImage.module.css'

const CatImage = () => {
  const [catUrl, setCatUrl] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchCat = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        'https://api.thecatapi.com/v1/images/search'
      )
      setCatUrl(response.data[0].url)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCat()
  }, [])

  return (
    <div className={styles.container}>
      <h1 className={styles.title}> Random cat image</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <img className={styles.image} src={catUrl} alt="Random Cat" />
      )}
      <button className={styles.button} onClick={fetchCat}>
        Load new image
      </button>
    </div>
  )
}

export default CatImage
