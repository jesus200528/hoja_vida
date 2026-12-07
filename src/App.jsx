
import { useState } from "react";
import Login from "./components/login";
import { obtenertoken } from "./services/api";

import Header from "./components/Header";
import FormularioDatos from "./components/formularioDatos";
import FormularioAcademico from "./components/formularioAcademico";
import FormularioExperiencia from "./components/formularioExperiencia";
import Vistaprevia from "./components/Vistapreiva";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [paso, setPaso] = useState(1);
  const [sesionIniciada, setSesionIniciada] = useState(false);

  const [Persona, setPersona] = useState({

    Foto: null,
    Nombre: "",
    Edad: "",
    Ciudad: "",
    Correo: "",
    Programa: "",
    Ficha: "",
    Jornada: "mañana",

    nivel: "",
    institucion: "",
    titulo: "",
    anio: "",

    cursos: [],

    Experiencia: []

  });

  // Funcion para guardar la hoja de vida
  const guardarhojavida = async () => {

    try {

      const direccion = "http://127.0.0.1:5000";

      // Enviar datos a la API
      async function enviarDatos(url, datos) {

        const respuesta = await fetch(direccion + url, {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${obtenertoken()}`
          },

          body: JSON.stringify(datos)

        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
          throw new Error(
            resultado.error || resultado.mensaje || "Error al guardar"
          );
        }

        return resultado;
      }

      // 1. Guardar datos personales
      const resultadoHoja = await enviarDatos("/api/registrohv", {

        nombre: Persona.Nombre,
        edad: Number(Persona.Edad),
        ciudad: Persona.Ciudad,
        correo: Persona.Correo,
        foto: null,
        programa: Persona.Programa,
        ficha: Persona.Ficha,
        jornada: Persona.Jornada

      });

      const idHoja = resultadoHoja.id;

      if (idHoja) {
        console.log("ID de la hoja de vida:", idHoja);
      } else {
        alert("No se pudo obtener el ID de la hoja de vida");
        return;
      }

      // 2. Guardar informacion academica
      if (
        Persona.nivel &&
        Persona.titulo &&
        Persona.institucion &&
        Persona.anio
      ) {

        await enviarDatos("/api/registroestudio/" + idHoja, {

          nivel_formacion: Persona.nivel,
          titulo_obtenido: Persona.titulo,
          institucion: Persona.institucion,
          anio_graduacion: Number(Persona.anio)

        });

      }

      // 3. Guardar cursos
      for (const curso of Persona.cursos) {

        await enviarDatos("/api/registrocursos/" + idHoja, {

          nombre_curso: curso

        });

      }

      // 4. Guardar experiencias laborales
      for (const experiencia of Persona.Experiencia) {

        const resultadoExperiencia = await enviarDatos(
          "/api/registroexperiencia/" + idHoja,
          {

            empresa: experiencia.empresa,
            cargo: experiencia.cargo,
            tiempo_experiencia: experiencia.tiempo,
            funciones: experiencia.funciones

          }
        );

        const idExperiencia =
          resultadoExperiencia.id || resultadoExperiencia.id_experiencia;

        if (!idExperiencia) {
          throw new Error("No se recibio el ID de la experiencia");
        }

        // 5. Guardar habilidades
        await enviarDatos(
          "/api/registrohabilidades/" + idExperiencia,
          {
            nombre: experiencia.habilidades
          }
        );

      }

      alert("¡Hoja de vida guardada correctamente!");

    } catch (error) {

      alert("Error al guardar: " + error.message);

      console.log(error);

    }

  };

  // Mostrar inicio de sesión si no ha ingresado
  if (!sesionIniciada) {
    return (
      <Login
        onLogin={() => setSesionIniciada(true)}
      />
    );
  }

  return (
    <>
      <Header />

      {paso === 1 && (
        <FormularioDatos
          Persona={Persona}
          setPersona={setPersona}
          siguiente={() => setPaso(2)}
        />
      )}

      {paso === 2 && (
        <FormularioAcademico
          Persona={Persona}
          setPersona={setPersona}
          siguiente={() => setPaso(3)}
          anterior={() => setPaso(1)}
        />
      )}

      {paso === 3 && (
        <FormularioExperiencia
          Persona={Persona}
          setPersona={setPersona}
          siguiente={() => setPaso(4)}
          anterior={() => setPaso(2)}
        />
      )}

      {paso === 4 && (
        <Vistaprevia
          Persona={Persona}
          anterior={() => setPaso(3)}
          guardar={guardarhojavida}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
