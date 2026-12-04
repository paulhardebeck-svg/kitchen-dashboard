import Header from './components/Header.jsx'
import CalendarPanel from './components/CalendarPanel.jsx'
import ChoresPanel from './components/ChoresPanel.jsx'
import GroceriesPanel from './components/GroceriesPanel.jsx'

export default function App() {
  return (
    <div className="dashboard">
      <Header />
      <main className="panels">
        <CalendarPanel />
        <ChoresPanel />
        <GroceriesPanel />
      </main>
    </div>
  )
}
