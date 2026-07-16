import { Battery } from "./components/Battery"
import { Form } from "./components/Form"


function App() {

  return (
    <>
    <h2>Battery Component Starting now!</h2>
    <section>
      <Form>
        {/* Label com input para o nível low de bateria */}
        {/* Label com input para o nível critical de bateria */}
        {/* Label com seletor na horizontal de nível de bateria variando de 0 a 100 */}
      </Form>
    </section>
    <div style={{ display: 'flex', flexDirection: 'column', height: "400px" }}>
    Battery level: 
    <Battery level={100} low={25} critical={10} />
    </div>
    </>
  )
}

export default App
