import './index.css'

const UserItem = props => {
  const {userDetails} = props
  const {name, email, phone, company, username, website, address} = userDetails
  return (
    <li className="user-item">
      <h3>
        {name}
        <span className="username">(@{username})</span>
      </h3>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>
        Website:{' '}
        <a href={`http://${website}`} target="_blank" rel="noreferrer">
          {website}
        </a>
      </p>
      <p>Company: {company?.name}</p>
      <p>Catchphrase: {company?.catchPhrase}</p>
      <p>
        Address: {address?.suite}, {address?.street}, {address?.city} -{' '}
        {address?.zipcode}
      </p>
      <p>
        Coordinates: {address?.geo?.lat}, {address?.geo?.lng}
      </p>
    </li>
  )
}

export default UserItem
