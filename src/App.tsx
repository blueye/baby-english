import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './routes'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
    console.log('🎓 Baby English App Started!')
    console.log('Current URL:', window.location.href)

    return (
        <ErrorBoundary>
            <Router>
                <AppRoutes />
            </Router>
        </ErrorBoundary>
    )
}

export default App
