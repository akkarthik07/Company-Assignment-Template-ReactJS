import {Component} from 'react'
import {ThreeDots} from 'react-loader-spinner'
import UserItem from '../UserItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Users extends Component {
  state = {
    usersList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getUsersList()
  }

  getUsersList = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const apiUrl = 'https://jsonplaceholder.typicode.com/users'
    const options = {method: 'GET'}
    const response = await fetch(apiUrl, options)
    // console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      this.setState({usersList: data, apiStatus: apiStatusConstants.success})
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderUsersList = () => {
    const {usersList} = this.state
    return (
      <ul className="users-list">
        {usersList.map(user => (
          <UserItem key={user.id} userDetails={user} />
        ))}
      </ul>
    )
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="50" width="50" color="#000000" ariaLabel="loading" />
    </div>
  )

  onClickRetry = () => {
    this.getUsersList()
  }

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-para">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="button"
        onClick={this.onClickRetry}
        className="failure-button"
      >
        Retry
      </button>
    </div>
  )

  renderSwitch = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderUsersList()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return <div>{this.renderSwitch()}</div>
  }
}

export default Users
