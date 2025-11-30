// Write your code here
import './index.css'

const SimilarProductItem = props => {
  const {eachProduct} = props
  const {imageUrl, title, price, brand, rating} = eachProduct
  return (
    <li className="item-container">
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        className="similar-product-image"
      />
      <h1 className="similar-product-heading">{title}</h1>
      <p className="simialr-product-brand">by {brand}</p>
      <div className="price-rating-container">
        <p className="simialr-product-price">Rs {price}/-</p>
        <div className="similar-rating-container">
          <p className="similar-product-rating">{rating}</p>
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
            className="similar-star-image"
          />
        </div>
      </div>
    </li>
  )
}

export default SimilarProductItem
