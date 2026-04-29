// Write your code here
import './index.css'
const RepositoryItem = props => {
  const {itemDetails} = props
  const {avatarUrl, forksCount, id, issuesCount, name, starsCount} = itemDetails

  return (
    <li className="item">
      <img className="avatar-img" src={avatarUrl} alt={name} />
      <h1>{name}</h1>
      <div className="hhhhhh">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
        />
        <p>{starsCount}</p>
      </div>
      <div className="hhhhhh">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
        />
        <p>{forksCount}</p>
      </div>
      <div className="hhhhhh">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
        />
        <p>{issuesCount}</p>
      </div>
    </li>
  )
}
export default RepositoryItem
