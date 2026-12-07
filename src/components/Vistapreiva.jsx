
function VistaPrevia({ Persona, anterior, guardar }) {

  return (
    <div className="formulario">

      <h2>Vista Previa</h2>

      <h3>Datos Personales</h3>

      <p>Nombre: {Persona.Nombre}</p>
      <p>Edad: {Persona.Edad}</p>
      <p>Ciudad: {Persona.Ciudad}</p>
      <p>Correo: {Persona.Correo}</p>
      <p>Programa: {Persona.Programa}</p>
      <p>Ficha: {Persona.Ficha}</p>
      <p>Jornada: {Persona.Jornada}</p>

      <h3>Información Académica</h3>

      <p>Nivel de formación: {Persona.nivel}</p>
      <p>Título obtenido: {Persona.titulo}</p>
      <p>Institución: {Persona.institucion}</p>
      <p>Año de graduación: {Persona.anio}</p>

      <div className="detalle">

        <span>Cursos</span>

        <div>
          {Array.isArray(Persona.cursos) && Persona.cursos.map((curso, indice) => (
            <p key={indice}>
              {curso}
            </p>
          ))}
        </div>

      </div>

      <h3>Experiencia Laboral</h3>

      {Array.isArray(Persona.Experiencia) && Persona.Experiencia.map((experiencia, indice) => (

        <div key={indice}>

          <h4>Empresa: {experiencia.empresa}</h4>

          <p>Cargo: {experiencia.cargo}</p>

          <p>Tiempo de experiencia: {experiencia.tiempo}</p>

          <p>Funciones: {experiencia.funciones}</p>

          <p>Habilidades técnicas:</p>

          {Array.isArray(experiencia.habilidades) ? (
            experiencia.habilidades.map((habilidad, index) => (
              <p key={index}>
                {habilidad}
              </p>
            ))
          ) : (
            <p>{experiencia.habilidades || "Sin habilidades registradas"}</p>
          )}

        </div>

      ))}

      <button type="button" onClick={anterior}>
        Anterior
      </button>

      <button type="button" onClick={guardar}>
        Guardar hoja de vida
      </button>

    </div>
  );
}

export default VistaPrevia;
