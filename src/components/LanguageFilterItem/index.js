// Write your code here
import './index.css'
const LanguageFilterItem = props => {
  const {itemDetalis, settingActiveId} = props
  const {id, language} = itemDetalis

  const givingActiveId = () => {
    settingActiveId(id)
  }

  return (
    <button type="button" onClick={givingActiveId}>
      <li>
        <h1>{language}</h1>
      </li>
    </button>
  )
}

export default LanguageFilterItem
