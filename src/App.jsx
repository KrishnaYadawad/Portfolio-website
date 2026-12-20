import Introduction from './components/introduction/Introduction'
import NavBar from './components/navbar/NavBar'
import './index.css'
 
const App = () => {
  return (
    <div className="min-h-screen bg-[#F9FAFB] font-[sans-serif]">
      <NavBar/>
      <Introduction/>
    </div>
  )
}

export default App
