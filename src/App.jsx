import Header from './components/Header.jsx'
import CalendarPanel from './components/CalendarPanel.jsx'
import ChoresPanel from './components/ChoresPanel.jsx'
import GroceriesPanel from './components/GroceriesPanel.jsx'
import DinnerStrip from './components/DinnerStrip.jsx'
import useNightMode from './hooks/useNightMode.js'

export default function App() {
  useNightMode()

  return (
    <div className="dashboard">
      <Header />
      <main className="panels">
        <CalendarPanel />
        <ChoresPanel />
        <div className="panel-stack">
          <DinnerStrip />
          <GroceriesPanel />
        </div>
      </main>
    </div>
  )
}
