
import { useState } from "react";

function FormularioAcademico({
  Persona,
  setPersona,
  siguiente,
  anterior
}) {

  const [nuevoCurso, setNuevoCurso] = useState("");

  // Agregar un curso
  const agregarCurso = () => {
    if (nuevoCurso.trim() === "") {
      alert("Ingrese el nombre del curso");
      return;
    }

    setPersona({
      ...Persona,
      cursos: [...Persona.cursos, nuevoCurso]
    });

    // Limpiar el campo
    setNuevoCurso("");
  };

  // Eliminar un curso
  const eliminarCursos = (indice) => {

    const cursosActualizados = Persona.cursos.filter(
      (_, i) => i !== indice
    );

    setPersona({
      ...Persona,
      cursos: cursosActualizados
    });
  };

  // Validar información antes de continuar
  const continuar = (e) => {
    e.preventDefault();

    if (Persona.nivel.trim() === "") {
      alert("Seleccione el nivel de formación");
      return;
    }

    if (Persona.titulo.trim() === "") {
      alert("Ingrese el título obtenido");
      return;
    }

    if (Persona.cursos.length === 0) {
      alert("Ingrese al menos un curso");
      return;
    }

    if (Persona.institucion.trim() === "") {
      alert("Ingrese la institución educativa");
      return;
    }

    if (Persona.anio.trim() === "") {
      alert("Ingrese el año de graduación");
      return;
    }

    if (siguiente) {
      siguiente();
    }
  };

  return (
    <div className="formulario">

      <h2>Información Académica</h2>

      <form onSubmit={continuar}>

        <div className="grupo">

          <label>Nivel de Formación</label>

          <select
            value={Persona.nivel}
            onChange={(e) =>
              setPersona({
                ...Persona,
                nivel: e.target.value
              })
            }
          >

            <option value="">Seleccione</option>
            <option value="Técnico">Técnico</option>
            <option value="Tecnólogo">Tecnólogo</option>
            <option value="Profesional">Profesional</option>

          </select>

        </div>

        <div className="grupo">

          <label>Título Obtenido</label>

          <input
            type="text"
            placeholder="Ingrese el título"
            value={Persona.titulo}
            onChange={(e) =>
              setPersona({
                ...Persona,
                titulo: e.target.value
              })
            }
          />

        </div>

        <div className="grupo">

          <label>Cursos Realizados</label>

          <input
            type="text"
            placeholder="Ingrese los cursos"
            value={nuevoCurso}
            onChange={(e) =>
              setNuevoCurso(e.target.value)
            }
          />

          <button
            type="button"
            onClick={agregarCurso}
          >
            + Agregar
          </button>

        </div>

        {/* Mostrar lista de cursos */}

        <div className="lista-cursos">

          {Persona.cursos.map((curso, indice) => (

            <div
              className="curso"
              key={indice}
            >

              <span>{curso}</span>

              <button
                type="button"
                onClick={() => eliminarCursos(indice)}
              >
                Eliminar
              </button>

            </div>

          ))}

        </div>

        <div className="grupo">

          <label>Institución Educativa</label>

          <input
            type="text"
            placeholder="Ingrese la institución"
            value={Persona.institucion}
            onChange={(e) =>
              setPersona({
                ...Persona,
                institucion: e.target.value
              })
            }
          />

        </div>

        <div className="grupo">

          <label>Año de Graduación</label>

          <input
            type="number"
            placeholder="Ejemplo: 2026"
            value={Persona.anio}
            onChange={(e) =>
              setPersona({
                ...Persona,
                anio: e.target.value
              })
            }
          />

        </div>

        <button type="submit">
          Continuar registro
        </button>

        <button
          type="button"
          onClick={anterior}
        >
          Anterior
        </button>

      </form>

    </div>
  );
}

export default FormularioAcademico;
