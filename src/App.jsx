import { Battery } from "./components/Battery"


function App() {

  return (
    <>
    <h2>Battery Component Starting now!</h2>
    <div style={{ display: 'flex', flexDirection: 'column', height: "400px" }}>
    Battery level: 
    <Battery level={100} low={25} critical={10} />
    </div>
    </>
  )
}

export default App
