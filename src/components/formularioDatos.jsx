
function Formulariopersona({ siguiente, Persona, setPersona }) {

    // Función del botón Continuar
    const Continuar = (e) => {
        e.preventDefault();

        if (Persona.Nombre.trim() === "") {
            alert("Ingresar nombre");
            return;
        }

        if (Persona.Edad === "" || Number(Persona.Edad) < 1 || Number(Persona.Edad) > 100) {
            alert("La edad debe estar entre 1 y 100");
            return;
        }

        if (Persona.Ciudad.trim() === "") {
            alert("Ingresar la ciudad");
            return;
        }

        if (Persona.Programa.trim() === "") {
            alert("Ingresar programa de formación");
            return;
        }

        const excorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!excorreo.test(Persona.Correo.trim())) {
            alert("Ingresar un correo electrónico válido");
            return;
        }

        if (Persona.Ficha.trim() === "") {
            alert("Ingresar número de ficha");
            return;
        }

        if (Persona.Jornada.trim() === "") {
            alert("Ingresar jornada");
            return;
        }

        if (siguiente) {
            siguiente();
        }
    };

    return (

        <div className="formulario">

            <h2>Registro de Aprendices</h2>

            <form onSubmit={Continuar}>

                <div className="grupo">
                    <label>Fotografía</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Foto: e.target.files[0]
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Nombre Completo</label>

                    <input
                        type="text"
                        placeholder="Ingrese su nombre"
                        value={Persona.Nombre}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Nombre: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Edad</label>

                    <input
                        type="number"
                        placeholder="Ingrese su edad"
                        value={Persona.Edad}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Edad: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Ciudad</label>

                    <input
                        type="text"
                        placeholder="Ingrese su ciudad"
                        value={Persona.Ciudad}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Ciudad: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Programa de Formación</label>

                    <input
                        type="text"
                        placeholder="Ejemplo: ADSO"
                        value={Persona.Programa}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Programa: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Correo Electrónico</label>

                    <input
                        type="email"
                        placeholder="correo@sena.edu.co"
                        value={Persona.Correo}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Correo: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Número de Ficha</label>

                    <input
                        type="number"
                        placeholder="Ingrese su ficha"
                        value={Persona.Ficha}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Ficha: e.target.value
                            })
                        }
                    />
                </div>

                <div className="grupo">
                    <label>Jornada</label>

                    <select
                        value={Persona.Jornada}
                        onChange={(e) =>
                            setPersona({
                                ...Persona,
                                Jornada: e.target.value
                            })
                        }
                    >
                        <option value="mañana">Mañana</option>
                        <option value="tarde">Tarde</option>
                        <option value="noche">Noche</option>
                        <option value="mixta">Mixta</option>
                    </select>

                </div>

                <button type="submit">
                    Continuar registro
                </button>

            </form>

        </div>
    );
}

export default Formulariopersona;
