import Header from './components/Header.jsx'
import CalendarPanel from './components/CalendarPanel.jsx'
import ChoresPanel from './components/ChoresPanel.jsx'
import GroceriesPanel from './components/GroceriesPanel.jsx'
import DinnerCard from './components/DinnerCard.jsx'
import FooterChips from './components/FooterChips.jsx'
import useNightMode from './hooks/useNightMode.js'
import useNow from './hooks/useNow.js'
import { FEATURES, SAMPLE_MODE } from './config/features.js'
import { EXTRAS } from './data/extras.js'

export default function App() {
  useNightMode()
  const now = useNow(60_000)
  const chips = FEATURES.footerChips ? EXTRAS.footerChips?.(now) : null

  return (
    <div className="dashboard">
      {SAMPLE_MODE && <span className="sample-badge">Sample data</span>}
      <Header />
      <main className="panels">
        <CalendarPanel />
        <ChoresPanel />
        <div className="panel-stack">
          <DinnerCard />
          <GroceriesPanel />
        </div>
      </main>
      {chips?.length > 0 && <FooterChips chips={chips} />}
    </div>
  )
}
