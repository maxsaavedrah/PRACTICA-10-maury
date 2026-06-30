import { useState } from "react";

function App() {
  const [contador, setContador] = useState(0);
  const [texto, setTexto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [color, setColor] = useState("lightblue");

  // 1. Evento onClick
  const manejarClick = () => {
    setContador(contador + 1);
  };

  // 2. Evento onChange
  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTexto(e.target.value);
  };

  // 3. Evento onSubmit
  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje(`Formulario enviado: ${texto}`);
  };

  // 4. Evento onMouseEnter
  const entrarMouse = () => {
    setColor("lightgreen");
  };

  // 5. Evento onMouseLeave
  const salirMouse = () => {
    setColor("lightblue");
  };

  // 6. Evento onKeyDown
  const manejarTecla = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      alert("Presionaste ENTER");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Práctica 10 - Eventos en React</h1>

      {/* onClick */}
      <button onClick={manejarClick}>
        Clicks: {contador}
      </button>

      <hr />

      {/* onChange y onKeyDown */}
      <input
        type="text"
        placeholder="Escribe algo"
        value={texto}
        onChange={manejarCambio}
        onKeyDown={manejarTecla}
      />

      <p>Texto ingresado: {texto}</p>

      <hr />

      {/* onSubmit */}
      <form onSubmit={manejarSubmit}>
        <button type="submit">Enviar formulario</button>
      </form>

      <p>{mensaje}</p>

      <hr />

      {/* onMouseEnter y onMouseLeave */}
      <div
        onMouseEnter={entrarMouse}
        onMouseLeave={salirMouse}
        style={{
          width: "200px",
          height: "100px",
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Pasa el mouse aquí
      </div>
    </div>
  );
}

export default App;
