
import { useState } from "react";
import { registro_usuario, login_usuario } from "../services/api";

function Login({ onLogin }) {

  const [registro, setRegistro] = useState(false);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const [mensaje, setMensaje] = useState("");

  const guardarUsuario = async (e) => {
    e.preventDefault();

    setMensaje("");

    // Comprobar campos vacíos
    if (nombre.trim() === "" || correo.trim() === "" ||
        password === "" || confirmar === "") {
      setMensaje("Todos los campos son obligatorios");
      return;
    }

    // Comprobar contraseña
    if (password.length < 8 || password.length > 15) {
      setMensaje("La contraseña debe tener entre 8 y 15 caracteres");
      return;
    }

    // Verificar contraseñas
    if (password !== confirmar) {
      setMensaje("Las contraseñas no coinciden");
      return;
    }

    try {
      const respuesta = await registro_usuario({
        nombre: nombre.trim(),
        correo: correo.trim(),
        password: password
      });

      setMensaje(respuesta.mensaje);

      setNombre("");
      setCorreo("");
      setPassword("");
      setConfirmar("");

      setRegistro(false);

    } catch (error) {
      setMensaje(error.message);
    }
  };

  // INICIAR SESIÓN
  const iniciarSesion = async (e) => {
    e.preventDefault();

    setMensaje("");

    try {
      const respuesta = await login_usuario({
        correo: correo,
        password: password
      });

      setMensaje(respuesta.mensaje);

      onLogin();

    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className="login-container">

      {registro ? (

        <>
          <h2>Crear cuenta de aprendiz</h2>

          <form onSubmit={guardarUsuario}>

            <input
              type="text"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirmar contraseña"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              required
            />

            <button type="submit">
              Registrarme
            </button>

          </form>

          <button onClick={() => setRegistro(false)}>
            Volver a iniciar sesión
          </button>
        </>

      ) : (

        <>
          <h2>Iniciar Sesión</h2>

          <form onSubmit={iniciarSesion}>

            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Iniciar Sesión
            </button>

          </form>

          <button onClick={() => setRegistro(true)}>
            Regístrate
          </button>
        </>

      )}

      <p>{mensaje}</p>

    </div>
  );
}

export default Login;
