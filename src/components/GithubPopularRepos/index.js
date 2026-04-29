import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]
import './index.css'
class GithubPopularRepos extends Component {
  state = {
    activeLangId: languageFiltersData[0].id,
    fetchingDetailsList: [],
    isLoding: true,
    isError: false, 
  }

  setTheActiveId = value => {
    this.setState({activeLangId: value}, this.getAllRepositories)
  }

  componentDidMount() {
    this.getAllRepositories()
  }

  somthingeWrong = () => {
    return (
      <div>
        <img
          className="img"
          src={'https://assets.ccbp.in/frontend/react-js/api-failure-view.png'}
          alt="failure view"
        />
        <h1>Somthing Went Wrong</h1>
      </div>
    )
  }
  getAllRepositories = async () => {
    const {activeLangId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeLangId}`

    this.setState({isLoding: true, isError: false})

    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.popular_repos.map(each => ({
        id: each.id,
        name: each.name,
        issuesCount: each.issues_count,
        starsCount: each.stars_count,
        forksCount: each.forks_count,
        avatarUrl: each.avatar_url,
      }))

      this.setState({
        fetchingDetailsList: updatedData,
        isLoding: false,
      })
    } else {
      this.setState({isLoding: false, isError: true})
    }
  }

  render() {
    const {isLoding, fetchingDetailsList, isError} = this.state

    let content

    if (isLoding) {
      if (isLoding) {
        content = (
          <div data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={50} width={50} />
          </div>
        )
      }
    } else if (isError) {
      content = this.somthingeWrong()
    } else {
      content = (
        <ul className="list-items">
          {fetchingDetailsList.map(echItem => (
            <RepositoryItem key={echItem.id} itemDetails={echItem} />
          ))}
        </ul>
      )
    }

    return (
      <div className="main-bg">
        <h1>Popular</h1>

        <ul className="langs-list">
          {languageFiltersData.map(eachItem => (
            <LanguageFilterItem
              key={eachItem.id}
              settingActiveId={this.setTheActiveId}
              itemDetalis={eachItem}
            />
          ))}
        </ul>

        {content}
      </div>
    )
  }
}
export default GithubPopularRepos
