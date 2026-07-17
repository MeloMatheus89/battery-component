import { useState } from "react";
import { Battery } from "./components/Battery"
import { Form } from "./components/Form"
import { InputText } from "./components/InputText"


function App() {

  const [lowBatteryLevel, setLowBatteryLevel] = useState(25);
  const [criticalBatteryLevel, setCriticalBatteryLevel] = useState(10);
  const [batteryLevel, setBatteryLevel] = useState(100);
  return (
    <>
    <h2>Battery Component Starting now!</h2>
    <section style={{display: 'flex', gap: "2 rem", width:"100%", justifyContent: "space-evenly"}}>
      <Form>
        
        {/* Label com input para o nível low de bateria */}
        <InputText label="Nível de bateria para baixo: " type="number" min='0' max='100' value={lowBatteryLevel} onChange={(e) => setLowBatteryLevel(e.target.value)}></InputText>
        {/* Label com input para o nível critical de bateria */}
        <InputText label="Nível de bateria crítico: " type="number" min='0' max='100' value={criticalBatteryLevel} onChange={(e) => setCriticalBatteryLevel(e.target.value)}></InputText>
        {/* Label com seletor na horizontal de nível de bateria variando de 0 a 100 */}
        <InputText label="Nível de bateria: " type="range" min='0' max='100' value={batteryLevel} onChange={(e) => setBatteryLevel(e.target.value)}></InputText>
      </Form>
    
    <div style={{ display: 'flex', flexDirection: 'column', height: "400px" }}>
    Battery level: 
    <Battery level={batteryLevel} low={lowBatteryLevel} critical={criticalBatteryLevel} />
    </div>
    </section>
    </>
  )
}

export default App
