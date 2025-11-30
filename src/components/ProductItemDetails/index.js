// Write your code here
import {Component} from 'react'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import Header from '../Header'
import SimilarProductItem from '../SimilarProductItem'

import './index.css'

const apiStatusContants = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  initial: 'INITIAL',
  inProcess: 'INPROCESS',
}

class ProductItemDetails extends Component {
  state = {
    status: apiStatusContants.initial,
    productsList: {},
    similarProductsList: [],
    quantity: 1,
  }

  componentDidMount() {
    this.getProductItemDetails()
  }

  getFormattedData = data => ({
    id: data.id,
    title: data.title,
    price: data.price,
    imageUrl: data.image_url,
    rating: data.rating,
    description: data.description,
    totalReviews: data.total_reviews,
    brand: data.brand,
    availability: data.availability,
  })

  getProductItemDetails = async () => {
    this.setState({status: apiStatusContants.inProcess})
    const {match} = this.props
    const {id} = match.params
    const apiUrl = `https://apis.ccbp.in/products/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      const updatedProductData = this.getFormattedData(data)
      const updatedSimilarProductData = data.similar_products.map(eachData =>
        this.getFormattedData(eachData),
      )
      this.setState({
        productsList: updatedProductData,
        similarProductsList: updatedSimilarProductData,
        status: apiStatusContants.success,
      })
    } else if (response.status === 404) {
      this.setState({status: apiStatusContants.failure})
    }
  }

  renderLoaderView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={80} width={80} />
    </div>
  )

  onContinueShopping = () => {
    const {history} = this.props
    history.replace('/products')
  }

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="error view"
      />
      <button
        type="button"
        className="continue-shopping-button"
        onClick={this.onContinueShopping}
      >
        Continue Shopping
      </button>
    </div>
  )

  onDecrease = () => {
    const {quantity} = this.state
    if (quantity > 1) {
      this.setState(prevState => ({quantity: prevState.quantity - 1}))
    }
  }

  onIncrease = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  renderProductItemDetails = () => {
    const {productsList, quantity} = this.state
    const {
      imageUrl,
      title,
      brand,
      price,
      rating,
      description,
      totalReviews,
      availability,
    } = productsList
    return (
      <div className="product-image-details-container">
        <div>
          <img src={imageUrl} alt="product" className="product-image" />
        </div>
        <div className="details-container">
          <h1 className="product-title">{title}</h1>
          <p className="price-amount">Rs {price}/-</p>
          <div className="raing-review-container">
            <div className="rating-container">
              <p className="rating-count">{rating}</p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                alt="star"
                className="rating-star-image"
              />
            </div>
            <p className="review-count">{totalReviews} Reviews</p>
          </div>
          <p className="product-description">{description}</p>
          <p className="info-text">
            <span className="info-text-bold">Available: </span>
            {availability}
          </p>
          <p className="info-text">
            <span className="info-text-bold">Brand: </span>
            {brand}
          </p>
          <div className="product-count-container">
            <button
              type="button"
              className="count-button"
              data-testid="minus"
              onClick={this.onDecrease}
            >
              <BsDashSquare className="icons-btn" />
            </button>
            <p className="quantity-count">{quantity}</p>
            <button
              type="button"
              className="count-button"
              data-testid="plus"
              onClick={this.onIncrease}
            >
              <BsPlusSquare className="icons-btn" />
            </button>
          </div>
          <button type="button" className="add-to-card-btn">
            Add to card
          </button>
        </div>
      </div>
    )
  }

  renderProductDetails = () => {
    const {status} = this.state
    switch (status) {
      case apiStatusContants.success:
        return this.renderProductItemDetails()
      case apiStatusContants.inProcess:
        return this.renderLoaderView()
      case apiStatusContants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {similarProductsList} = this.state
    return (
      <>
        <Header />
        <div className="product-item-details-container">
          {this.renderProductDetails()}
          <div className="similar-product-container">
            <h1>Similar product</h1>
            <ul className="similar-product-item-container">
              {similarProductsList.map(eachProduct => (
                <SimilarProductItem
                  key={eachProduct.id}
                  eachProduct={eachProduct}
                />
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }
}

export default ProductItemDetails
