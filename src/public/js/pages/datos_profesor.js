(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const formularioActualizarDatos = document.querySelector("[data-formulario]")
        const nombresUsuario = document.querySelectorAll("[data-nombreUsuario]")
        const errores = document.querySelectorAll(".formulario-datos__mensaje-error")
        const inputs = document.querySelectorAll("input[type='text'], input[type='email']")
        const selectGrado = document.querySelector("select")
        const opcionSeleccionada = new Array(selectGrado.children.length)
        const btnMostrarContrasenia = document.querySelectorAll("[data-mostrarClave]")

        btnMostrarContrasenia.forEach(boton => {
            boton.onclick = () =>{
                if (formularioActualizarDatos.contrasenia.type === 'password') {
                    formularioActualizarDatos.contrasenia.type = 'text'
                    formularioActualizarDatos.confirmar_contrasenia.type = 'text'
                    btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye-slash"></i>'
                    btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye-slash"></i>'
                } else {
                    formularioActualizarDatos.contrasenia.type = 'password'
                    formularioActualizarDatos.confirmar_contrasenia.type = 'password'
                    btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye"></i>'
                    btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye"></i>'
                }
            }
        })

        const detectarOpcionSeleccionada = () => {
            for (let i = 0; i < 4; i++)
                opcionSeleccionada[i] = selectGrado.children[i].selected
        }

        detectarOpcionSeleccionada()

        for (let i = 1; i < inputs.length; i++)
            inputs[i].oninput = () => errores[i - 1].innerText = ""

        //Limpieza de errores para las contraseñas
        formularioActualizarDatos.contrasenia.oninput = () => {
            errores[7].innerHTML = ""
            errores[8].innerHTML = ""
        }
        formularioActualizarDatos.confirmar_contrasenia.oninput = () => {
            errores[7].innerHTML = ""
            errores[8].innerHTML = ""
        }

        const restringirSoloLetras = e => {
            let key = window.Event ? e.which : e.keyCode
            let char = String.fromCharCode(key)
            let regex = /^[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*$/
            if (!regex.test(char)) {
                e.preventDefault()
                return false
            }
        }

        const restringirSoloNumeros = e => {
            let key = window.Event ? e.which : e.keyCode
            let char = String.fromCharCode(key)
            let regex = /^[0-9]*$/

            // Detectar si la tecla presionada es Enter (código 13)
            if (key === 13)
                return true

            if (!regex.test(char)) {
                e.preventDefault()
                return false
            }
        }

        formularioActualizarDatos.apellido_paterno.onkeypress = restringirSoloLetras
        formularioActualizarDatos.apellido_materno.onkeypress = restringirSoloLetras
        formularioActualizarDatos.nombre.onkeypress = restringirSoloLetras
        formularioActualizarDatos.telefono.onkeypress = restringirSoloNumeros

        formularioActualizarDatos.onchange = e => {
            switch (e.target.name) {
                case "sexo":
                    switch (e.target.value) {
                        case "H":
                            selectGrado.innerHTML = `
                                <option value="Lic." ${opcionSeleccionada[0] ? "selected" : ""}>Licenciado</option>
                                <option value="Ing." ${opcionSeleccionada[1] ? "selected" : ""}>Ingeniero</option>
                                <option value="Mtro." ${opcionSeleccionada[2] ? "selected" : ""}>Maestro</option>
                                <option value="Dr." ${opcionSeleccionada[3] ? "selected" : ""}>Doctor</option>
                            `
                            break;
                        case "M":
                            selectGrado.innerHTML = `
                                <option value="Lic." ${opcionSeleccionada[0] ? "selected" : ""}>Licenciada</option>
                                <option value="Ing." ${opcionSeleccionada[1] ? "selected" : ""}>Ingeniera</option>
                                <option value="Mtra." ${opcionSeleccionada[2] ? "selected" : ""}>Maestra</option>
                                <option value="Dra." ${opcionSeleccionada[3] ? "selected" : ""}>Doctora</option>
                                `
                            break;
                    }
                    break;
                case "grado":
                    detectarOpcionSeleccionada()
                    break;
            }
        }

        const validarCampos = () => {
            let hayErrores = false
            let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;

            //Validaciones para la contraseña
            if (formularioActualizarDatos.contrasenia.value.trim() != "") {
                if(formularioActualizarDatos.confirmar_contrasenia.value.trim() == ""){
                    hayErrores = true;
                    errores[8].innerText = "Por favor, confirma la contraseña"
                    formularioActualizarDatos.confirmar_contrasenia.focus()
                }
                else if(formularioActualizarDatos.contrasenia.value != formularioActualizarDatos.confirmar_contrasenia.value){
                    hayErrores = true;
                    errores[7].innerText = "Las contraseñas no coinciden"
                    formularioActualizarDatos.contrasenia.focus()
                }
            }
            //Validaciones para el usuario
            if (formularioActualizarDatos.usuario.validity.valueMissing || formularioActualizarDatos.usuario.value.trim() == "") {
                hayErrores = true;
                errores[6].innerText = "Por favor, escriba su usuario"
                formularioActualizarDatos.usuario.focus()
            }
            //Validaciones para el correo electrónico
            if (formularioActualizarDatos.email.validity.valueMissing || formularioActualizarDatos.email.value.trim() == "") {
                hayErrores = true;
                errores[5].innerText = "Por favor, escriba su correo electrónico"
                formularioActualizarDatos.email.focus()
            }
            else if (formularioActualizarDatos.email.validity.patternMismatch) {
                hayErrores = true;
                errores[5].innerText = "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx"
                formularioActualizarDatos.email.focus()
            }
            //Validaciones para el telefono
            if (formularioActualizarDatos.telefono.validity.valueMissing || formularioActualizarDatos.telefono.value.trim() == "") {
                hayErrores = true;
                errores[4].innerText = "Por favor, escriba su teléfono"
                formularioActualizarDatos.telefono.focus()
            }
            else if (formularioActualizarDatos.telefono.validity.tooShort) {
                hayErrores = true;
                errores[4].innerText = "El número de teléfono debe de tener 10 digitos"
                formularioActualizarDatos.telefono.focus()
            }
            //Validaciones para la dirección
            if (formularioActualizarDatos.direccion.validity.valueMissing || formularioActualizarDatos.direccion.value.trim() == "") {
                hayErrores = true;
                errores[3].innerText = "Por favor, escriba su direccion"
                formularioActualizarDatos.direccion.focus()
            }
            //Validaciones para el nombre
            if (formularioActualizarDatos.nombre.validity.valueMissing || formularioActualizarDatos.nombre.value.trim() == "") {
                hayErrores = true;
                errores[2].innerText = "Por favor, escriba su nombre"
                formularioActualizarDatos.nombre.focus()
            }
            else if (!regex.test(formularioActualizarDatos.nombre.value)) {
                hayErrores = true;
                errores[2].innerText = "El nombre no puede contener números, símbolos o signos."
                formularioActualizarDatos.nombre.focus()
            }
            //Validaciones para el apellido materno
            if (formularioActualizarDatos.apellido_materno.validity.valueMissing || formularioActualizarDatos.apellido_materno.value.trim() == "") {
                hayErrores = true;
                errores[1].innerText = "Por favor, escriba su apellido materno"
                formularioActualizarDatos.apellido_materno.focus()
            }
            else if (!regex.test(formularioActualizarDatos.apellido_materno.value)) {
                hayErrores = true;
                errores[1].innerText = "El apellido materno no puede contener números, símbolos o signos."
                formularioActualizarDatos.apellido_materno.focus()
            }
            //Validaciones para el apellido paterno
            if (formularioActualizarDatos.apellido_paterno.validity.valueMissing || formularioActualizarDatos.apellido_paterno.value.trim() == "") {
                hayErrores = true;
                errores[0].innerText = "Por favor, escriba su apellido paterno"
                formularioActualizarDatos.apellido_paterno.focus()
            } else if (!regex.test(formularioActualizarDatos.apellido_paterno.value)) {
                hayErrores = true;
                errores[0].innerText = "El apellido paterno no puede contener números, símbolos o signos."
                formularioActualizarDatos.apellido_paterno.focus()
            }

            return hayErrores
        }

        const actualizarDatosUsuario = async () => {
            const datosFormulario = new FormData(formularioActualizarDatos)

            let peticion = await fetch("datosDocente/actualizarDatos", {
                "method": "POST",
                "body": datosFormulario
            })

            let respuestaPeticion = await peticion.json()

            //Si el docente se agrega correctamente
            if (respuestaPeticion.status == 1) {
                swal({
                    "title": "Éxito",
                    "text": "Datos del usuario actualizados correctamente",
                    "icon": "success"
                }).then(() => {
                    nombresUsuario[0].innerHTML = `${formularioActualizarDatos.grado.value} ${formularioActualizarDatos.apellido_paterno.value} ${formularioActualizarDatos.apellido_materno.value} ${formularioActualizarDatos.nombre.value}`
                    nombresUsuario[1].innerHTML = `${formularioActualizarDatos.grado.value} ${formularioActualizarDatos.apellido_paterno.value} ${formularioActualizarDatos.apellido_materno.value} ${formularioActualizarDatos.nombre.value}
                    <small>Proyectos terminales</small>`
                })
            }
            // Si el docente no se inserta
            else {
                //Por qué hay algun campo duplicado
                if (respuestaPeticion.error.includes("Duplicate entry")) {
                    let variableDuplicada = ""

                    if (respuestaPeticion.error.includes("profesores.usuario_UNIQUE"))
                        variableDuplicada = "nombre de usuario" //9
                    if (respuestaPeticion.error.includes("profesores.email_UNIQUE"))
                        variableDuplicada = "correo electrónico" // 8
                    if (respuestaPeticion.error.includes("profesores.telefono_UNIQUE"))
                        variableDuplicada = "número de teléfono" // 7
                    if (respuestaPeticion.error.includes("profesores.PRIMARY"))
                        variableDuplicada = "número de empleado" //0

                    swal({
                        "title": "Error",
                        "text": `Ya existe un profesor con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
                        "icon": "error"
                    }).then(() => {
                        switch (variableDuplicada) {
                            case "número de empleado":
                                formularioActualizarDatos.numero_empleado.focus()
                                errores[0].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                                break
                            case "número de teléfono":
                                formularioActualizarDatos.telefono.focus()
                                errores[4].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                                break
                            case "correo electrónico":
                                formularioActualizarDatos.email.focus()
                                errores[5].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                                break
                            case "nombre de usuario":
                                formularioActualizarDatos.usuario.focus()
                                errores[6].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                                break
                        }
                    })
                }
                else{
                    swal({
                        "title" : "Error",
                        "text" : respuestaPeticion.error,
                        "icon" : "error"
                    })
                }
            }
        }

        formularioActualizarDatos.onsubmit = async e => {
            e.preventDefault()
            if (!validarCampos())
                actualizarDatosUsuario()
        }
    })
})()