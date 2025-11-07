import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import './NotFound.css'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">😕</div>
        <h1>Page Not Found</h1>
        <p>Sorry, we couldn't find the page you're looking for.</p>
        <Button onClick={() => navigate('/')}>
          Go Back Home
        </Button>
      </div>
    </div>
  )
}

export default NotFound