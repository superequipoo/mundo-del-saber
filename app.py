from flask import (
    Flask,
    render_template,
    request,
    redirect,
    url_for,
    session,
    flash,
    render_template_string
)

import sqlite3

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from functools import wraps


# =====================================
# CONFIGURACIÓN DE FLASK
# =====================================

app = Flask(__name__)

app.secret_key = "cambia_esta_clave_por_una_clave_secreta"


# Nombre de la base de datos
DATABASE = "usuarios.db"


# =====================================
# CONEXIÓN CON SQLITE
# =====================================

def conectar_db():

    conexion = sqlite3.connect(DATABASE)

    conexion.row_factory = sqlite3.Row

    return conexion


# =====================================
# CREAR TABLA DE USUARIOS
# =====================================

# =====================================
# CREAR Y ACTUALIZAR TABLA DE USUARIOS
# =====================================

def crear_tabla():

    conexion = conectar_db()

    conexion.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            nombre TEXT NOT NULL,

            correo TEXT NOT NULL UNIQUE,

            password TEXT NOT NULL,

            rol TEXT NOT NULL DEFAULT 'estudiante'

        )
    """)

    # Revisar si la columna rol ya existe
    columnas = conexion.execute(
        "PRAGMA table_info(usuarios)"
    ).fetchall()

    nombres_columnas = [columna["name"] for columna in columnas]

    # Si la base de datos ya existía,
    # agregar la columna sin borrar los usuarios
    if "rol" not in nombres_columnas:

        conexion.execute("""
            ALTER TABLE usuarios
            ADD COLUMN rol TEXT NOT NULL DEFAULT 'estudiante'
        """)

    conexion.commit()
    conexion.close()

# =====================================
# PROTEGER RUTAS
# =====================================

def login_requerido(funcion):

    @wraps(funcion)
    def verificar(*args, **kwargs):

        if "usuario_id" not in session:

            flash("Primero debes iniciar sesión.")

            return redirect(url_for("login"))

        return funcion(*args, **kwargs)

    return verificar


# =====================================
# PÁGINA PRINCIPAL
# =====================================

@app.route("/")
def inicio():

    # Si ya inició sesión, entrar al panel
    if "usuario_id" in session:

        return redirect(url_for("panel"))

    return render_template("index.html")


# =====================================
# REGISTRO DE USUARIOS
# =====================================

@app.route("/registro", methods=["GET", "POST"])
def registro():

    if "usuario_id" in session:

        return redirect(url_for("panel"))

    if request.method == "POST":

        nombre = request.form.get("nombre", "").strip()

        correo = request.form.get("correo", "").strip().lower()

        password = request.form.get("password", "")

        confirmar = request.form.get("confirmar_password", "")


        # Comprobar campos
        if not nombre or not correo or not password:

            flash("Todos los campos son obligatorios.")

            return redirect(url_for("registro"))


        # Comprobar longitud de contraseña
        if len(password) < 8:

            flash("La contraseña debe tener al menos 8 caracteres.")

            return redirect(url_for("registro"))


        # Confirmar contraseña
        if password != confirmar:

            flash("Las contraseñas no coinciden.")

            return redirect(url_for("registro"))


        # Cifrar contraseña
        password_segura = generate_password_hash(password)


        conexion = conectar_db()

        try:

            conexion.execute("""

                INSERT INTO usuarios (nombre, correo, password)

                VALUES (?, ?, ?)

            """, (nombre, correo, password_segura))

            conexion.commit()

            flash("¡Tu cuenta se creó correctamente! Ahora inicia sesión.")

            return redirect(url_for("login"))


        except sqlite3.IntegrityError:

            flash("Este correo electrónico ya está registrado.")

            return redirect(url_for("registro"))


        finally:

            conexion.close()


    return render_template("registro.html")


# =====================================
# INICIAR SESIÓN
# =====================================


@app.route("/login", methods=["GET", "POST"])
def login():

    # Si ya inició sesión, enviarlo directamente al panel
    if session.get("usuario_id"):
        return redirect(url_for("panel"))

    if request.method == "POST":

        correo = request.form["correo"].strip().lower()
        password = request.form["password"]

        conexion = conectar_db()
        usuario = conexion.execute(
            "SELECT * FROM usuarios WHERE correo = ?",
            (correo,)
        ).fetchone()
        conexion.close()

        if usuario and check_password_hash(usuario["password"], password):

            session["usuario_id"] = usuario["id"]
            session["usuario_nombre"] = usuario["nombre"]
            session["usuario_correo"] = usuario["correo"]

            return redirect(url_for("panel"))

        flash("Correo o contraseña incorrectos.")

    return render_template("login.html")

# =====================================
# PANEL DEL ESTUDIANTE
# =====================================

@app.route("/panel")
@login_requerido
def panel():
    return render_template("panel.html")
    


@app.route('/lengua')
@login_requerido
def lengua():
    return render_template('lengua.html')


@app.route("/lengua_1parcial")
def lengua_1parcial():
    return render_template('lengua_1parcial.html')

@app.route("/tiposlectura")
def tiposlectura():
    return render_template('tiposlectura.html')

@app.route("/fantasia")
def fantasia():
    return render_template('fantasia.html')

@app.route("/misterio")
def misterio():
    return render_template('misterio.html')

@app.route("/terror")
def terror():
    return render_template('terror.html')

@app.route("/aventura")
def aventura():
    return render_template('aventura.html')

@app.route("/lengua_1parcial_informacion")
def lengua_1parcial_informacion():
    return render_template('lengua_1parcial_informacion.html')

@app.route("/lengua_1parcial_preguntas")
def lengua_1parcial_preguntas():
    return render_template('lengua_1parcial_preguntas.html')

#######################################################3

@app.route("/lengua_2parcial")
def lengua_2parcial():
    return render_template('lengua_2parcial.html')

@app.route("/lengua_2parcial_informacion")
def lengua_2parcial_informacion():
    return render_template('lengua_2parcial_informacion.html')

@app.route("/lengua_2parcial_preguntas")
def lengua_2parcial_preguntas():
    return render_template('lengua_2parcial_preguntas.html')

########################################################

@app.route("/lengua_3parcial")
def lengua_3parcial():
    return render_template('lengua_3parcial.html')


@app.route("/lengua_3parcial_informacion")
def lengua_3parcial_informacion():
    return render_template('lengua_3parcial_informacion.html')

@app.route("/lengua_3parcial_preguntas")
def lengua_3parcial_preguntas():
    return render_template('lengua_3parcial_preguntas.html')

@app.route("/lengua_3parcial_ejercicios")
def lengua_3parcial_ejercicios():
    return render_template('lengua_3parcial_ejercicios.html')

##########################################################
@app.route("/lengua_4parcial")
def lengua_4parcial():
    return render_template('lengua_4parcial.html')

@app.route("/lengua_4semestre_informacion")
def lengua_4semestre_informacion():
    return render_template('lengua_4semestre_informacion.html')

@app.route("/lengua_4semestre_preguntas")
def lengua_4semestre_preguntas():
    return render_template('lengua_4semestre_preguntas.html')

@app.route("/lengua_4semestre_ejercicios")
def lengua_4semestre_ejercicios():
    return render_template('lengua_4semestre_ejercicios.html')
#############################################################3
@app.route("/lengua_5parcial")
def lengua_5parcial():
    return render_template('lengua_5parcial.html')

@app.route("/lengua_5parcial_informacion")
def lengua_5parcial_informacion():
    return render_template('lengua_5parcial_informacion.html')

@app.route("/lengua_5parcial_preguntas")
def lengua_5parcial_preguntas():
    return render_template('lengua_5parcial_preguntas.html')

@app.route("/lengua_5parcial_ejercicios")
def lengua_5parcial_ejercicios():
    return render_template('lengua_5parcial_ejercicios.html')

##########################################################

@app.route("/español_1año")
def español_1año():
    return render_template('español_1año.html')

@app.route("/español_1año_ejercicios")
def español_1año_ejercicios():
    return render_template('español_1año_ejercicios.html')

@app.route("/español_2año")
def español_2año():
    return render_template('español_2año.html')

@app.route("/español_2año_ejercicios")
def español_2año_ejercicios():
    return render_template('español_2año_ejercicios.html')

@app.route("/español_3año")
def español_3año():
    return render_template('español_3año.html')

@app.route("/español_3año_ejercicios")
def español_3año_ejercicios():
    return render_template('español_3año_ejercicios.html')


















@app.route("/matematicas")
@login_requerido
def matematicas():
    return render_template('matematicas.html')

@app.route("/matematicas_1parcial")
def matematicas_1parcial():
    return render_template('matematicas_1parcial.html')

@app.route('/aritmetica/informacion')
def aritmetica_informacion():
    return render_template('aritmetica_informacion.html')


@app.route('/aritmetica/ejercicios')
def aritmetica_ejercicios():
    return render_template('aritmetica_ejercicios.html')


@app.route('/aritmetica/preguntas')
def aritmetica_preguntas():
    return render_template('aritmetica_preguntas.html')

#############################################

@app.route("/matematicas_2parcial")
def matematicas_2parcial():
    return render_template('matematicas_2parcial.html')

@app.route('/algebra')
def algebra():
    return render_template('algebra.html')


@app.route('/algebra/informacion')
def algebra_informacion():
    return render_template('algebra_informacion.html')


@app.route('/algebra/ejercicios')
def algebra_ejercicios():
    return render_template('algebra_ejercicios.html')


@app.route('/algebra/preguntas')
def algebra_preguntas():
    return render_template('algebra_preguntas.html')

####################################################

@app.route("/matematicas_3parcial")
def matematicas_3parcial():
    return render_template('matematicas_3parcial.html')


@app.route('/pensamiento_algebraico')
def pensamiento_algebraico():
    return render_template('pensamiento_algebraico.html')


@app.route('/pensamiento_algebraico/informacion')
def pensamiento_algebraico_informacion():
    return render_template('pensamiento_algebraico_informacion.html')


@app.route('/pensamiento_algebraico/ejercicios')
def pensamiento_algebraico_ejercicios():
    return render_template('pensamiento_algebraico_ejercicios.html')


@app.route('/pensamiento_algebraico/preguntas')
def pensamiento_algebraico_preguntas():
    return render_template('pensamiento_algebraico_preguntas.html')


######################################################
@app.route("/matematicas_4parcial")
def matematicas_4parcial():
    return render_template('matematicas_4parcial.html')

@app.route('/trigonometria')
def trigonometria():
    return render_template('trigonometria.html')


@app.route('/trigonometria/informacion')
def trigonometria_informacion():
    return render_template('trigonometria_informacion.html')


@app.route('/trigonometria/ejercicios')
def trigonometria_ejercicios():
    return render_template('trigonometria_ejercicios.html')


@app.route('/trigonometria/preguntas')
def trigonometria_preguntas():
    return render_template('trigonometria_preguntas.html')


#######################################################
@app.route("/matematicas_5parcial")
def matematicas_5parcial():
    return render_template('matematicas_5parcial.html')

# =====================================
# CALCULO DIFERENCIAL - QUINTO SEMESTRE
# =====================================

@app.route('/calculo_diferencial')
def calculo_diferencial():
    return render_template('calculo_diferencial.html')


@app.route('/calculo_diferencial/informacion')
def calculo_diferencial_informacion():
    return render_template('calculo_diferencial_informacion.html')


@app.route('/calculo_diferencial/ejercicios')
def calculo_diferencial_ejercicios():
    return render_template('calculo_diferencial_ejercicios.html')


@app.route('/calculo_diferencial/preguntas')
def calculo_diferencial_preguntas():
    return render_template('calculo_diferencial_preguntas.html')


##########################################################
@app.route("/matematicas_6parcial")
def matematicas_6parcial():
    return render_template('matematicas_6parcial.html')

# =====================================
# PENSAMIENTO ESTADISTICO Y PROBABILISTICO
# SEXTO SEMESTRE
# =====================================

@app.route('/pensamiento_estadistico')
def pensamiento_estadistico():
    return render_template('pensamiento_estadistico.html')


@app.route('/pensamiento_estadistico/informacion')
def pensamiento_estadistico_informacion():
    return render_template('pensamiento_estadistico_informacion.html')


@app.route('/pensamiento_estadistico/ejercicios')
def pensamiento_estadistico_ejercicios():
    return render_template('pensamiento_estadistico_ejercicios.html')


@app.route('/pensamiento_estadistico/preguntas')
def pensamiento_estadistico_preguntas():
    return render_template('pensamiento_estadistico_preguntas.html')


##########################################################
@app.route("/matematicas_1año")
def matematicas_1año():
    return render_template('matematicas_1año.html')

@app.route("/matematicas_1año_ejercicios")
def matematicas_1año_ejercicios():
    return render_template('matematicas_1año_ejercicios.html')

############################################
@app.route("/matematicas_2año")
def matematicas_2año():
    return render_template('matematicas_2año.html')

@app.route("/matematicas_2año_ejercicios")
def matematicas_2año_ejercicios():
    return render_template('matematicas_2año_ejercicios.html')
##################################################
@app.route("/matematicas_3año")
def matematicas_3año():
    return render_template('matematicas_3año.html')

@app.route("/matematicas_3año_ejercicios")
def matematicas_3año_ejercicios():
    return render_template('matematicas_3año_ejercicios.html')

#------------------------------------------


@app.after_request
def evitar_cache(respuesta):

    respuesta.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    respuesta.headers["Pragma"] = "no-cache"
    respuesta.headers["Expires"] = "0"

    return respuesta


#------------------------------------------

# =====================================
# CERRAR SESIÓN
# =====================================

@app.route("/logout")
def logout():

    session.clear()

    flash("Has cerrado sesión correctamente.")

    return redirect(url_for("inicio"))


# =====================================
# EJECUTAR APLICACIÓN
# =====================================

if __name__ == "__main__":

    crear_tabla()

    app.run(debug=True)