import Styles from './LikedBooks.module.css';

function LikedBooks({ data: { image, title } }) {

  return (
    <div className={Styles.card}>
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  )
}

export default LikedBooks