import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import MachineInfo from './screens/MachineInfo.jsx'
import NotFound from './components/NotFound.jsx'
import MachineReport from './screens/MachineReport'
import IssueConfirmation from './screens/IssueConfirmation'

function App() {
  return (
    <BrowserRouter>
            <Routes>
                <Route path='/'>
                    <Route path='/machines/:id' element={<MachineInfo />} />
                    <Route path='/machines/:id/report' element={<MachineReport />} />
                    <Route path='/machines/:id/success' element={<IssueConfirmation />} />
                    <Route path='*' element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
  )
}

export default App
