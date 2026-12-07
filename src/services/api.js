
// Dirección del backend
const API_URL = "http://127.0.0.1:5000";

// Obtener token
export const obtenertoken = () => {
    return localStorage.getItem("token");
};

// Enviar solicitudes al servidor
export const apirequest = async (endpoint, opciones = {}) => {

    const token = obtenertoken();

    // Crear los encabezados
    const headers = {
        ...opciones.headers
    };

    if (opciones.body) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    // Petición al backend Flask
    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...opciones,
        headers,
    });

    // Verificar la respuesta
    const data = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(data.mensaje || "Error en la solicitud");
    }

    return data;
};

// REGISTRO DE USUARIOS
export const registro_usuario = (datos) => {
    return apirequest("/api/registrousuario", {
        method: "POST",
        body: JSON.stringify(datos),
    });
};

// Inicio de sesión
export const login_usuario = async (datos) => {

    const respuesta = await apirequest("/api/login", {
        method: "POST",
        body: JSON.stringify(datos),
    });

    localStorage.setItem("token", respuesta.token);
    localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));

    return respuesta;
};

// Cerrar sesión
export const cerrar_sesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
};
