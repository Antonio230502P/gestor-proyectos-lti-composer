(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const formularioLogin = document.querySelector("[data-formulario]")
        const btnMostrarPassword = document.querySelector("[data-btnMostrarPassword]")
        const errores = document.querySelectorAll(".contenedor-input__mensaje-error")
        const inputs = document.querySelectorAll("input")
        const url = new URL(window.location)
        const id = url.searchParams.get("id")

        inputs[0].focus()

        for (let i = 0; i < inputs.length; i++)
            inputs[i].oninput = () => errores[i].innerHTML = ""

        const alertaAccesoDenegado = () => {
            swal({
                "title": "Acceso denegado",
                "text": "Lo sentimos, pero ya no está dado de alta en el sistema de gestión de proyectos de LTI",
                "icon": "error"
            })
        }

        const validarCampos = () => {
            let hayErrores = false

            //Validaciones en la contraseña
            if (formularioLogin.password.validity.valueMissing || formularioLogin.password.value.trim() == "") {
                hayErrores = true;
                errores[1].innerText = "Por favor, escriba su contraseña"
                formularioLogin.password.focus()
            }
            //Validaciones para el usuario
            if (formularioLogin.usuario.validity.valueMissing || formularioLogin.usuario.value.trim() == "") {
                hayErrores = true;
                errores[0].innerText = "Por favor, escriba su usuario"
                formularioLogin.usuario.focus()
            }

            return hayErrores
        }

        formularioLogin.onsubmit = async e => {
            e.preventDefault()

            //Si los campos no están vacios
            if (!validarCampos()) {
                const datosFormulario = new FormData(formularioLogin)
                let peticion = await fetch("login/iniciarSesion", {
                    "method": "POST",
                    "body": datosFormulario
                })
                let datosUsuario = await peticion.json()
                console.log(datosUsuario)

                switch (datosUsuario.nivel_acceso) {
                    case "I": // Usuario inactivo
                        alertaAccesoDenegado()
                        break;
                    case "P": // Profesor
                    case "PA": // Profesor administrador
                    case "AA": // Alumno administrador
                        if (id === null) {
                            window.location.href = "escritorio"
                        }
                        else {
                            window.location.href = `proyecto?id=${id}`
                        }
                        break
                    case "A": // Alumno                        
                        window.location.href = `proyecto?id=${datosUsuario.id_proyecto}`
                        break
                    default:
                        swal({
                            "title": "Error",
                            "text": "Usuario y/o contraseña incorrectos",
                            "icon": "error"
                        })
                        break;
                }
            }
        }

        btnMostrarPassword.onclick = () => {
            if (formularioLogin.password.type === 'password') {
                formularioLogin.password.type = 'text';
                btnMostrarPassword.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
                <path d="M8 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM.177 2.354a.5.5 0 0 1 .683-.183l13.14 13.14a.5.5 0 0 1-.683.183l-1.47-1.47a.5.5 0 0 1 0-.708l-1.47-1.47a2.5 2.5 0 0 1-3.536-3.536l-1.47-1.47a.5.5 0 0 1-.183 0l-1.76-1.76a.5.5 0 0 1-.183-.683z"/>
            </svg>`;
            } else {
                formularioLogin.password.type = 'password';
                btnMostrarPassword.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
                <path d="M8 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM1 8s3-5.5 7-5.5c2.182 0 4.11 1.137 5.41 2.997a.5.5 0 0 1-.68.733C11.69 4.38 9.914 3.5 8 3.5c-3 0-6 5.5-6 5.5z"/>
            </svg>`;
            }
        }
    })
})()
