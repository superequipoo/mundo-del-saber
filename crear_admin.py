from app import conectar_db, crear_tabla
from werkzeug.security import generate_password_hash
from getpass import getpass
import sqlite3


# Preparar la base de datos
crear_tabla()

print("\n================================")
print("     CREAR ADMINISTRADOR")
print("================================\n")

nombre = input("Nombre del administrador: ").strip()
correo = input("Correo del administrador: ").strip().lower()

password = getpass("Contraseña: ")
confirmar = getpass("Confirmar contraseña: ")

if not nombre or not correo or not password:
    print("\nTodos los campos son obligatorios.")

elif len(password) < 8:
    print("\nLa contraseña debe tener al menos 8 caracteres.")

elif password != confirmar:
    print("\nLas contraseñas no coinciden.")

else:

    conexion = conectar_db()

    try:

        existente = conexion.execute(
            "SELECT id FROM usuarios WHERE correo = ?",
            (correo,)
        ).fetchone()

        if existente:
            print("\nEse correo ya está registrado.")
            print("Utiliza otro correo.")

        else:

            password_segura = generate_password_hash(password)

            conexion.execute("""
                INSERT INTO usuarios
                (nombre, correo, password, rol)
                VALUES (?, ?, ?, 'admin')
            """, (nombre, correo, password_segura))

            conexion.commit()

            print("\n¡Administrador creado correctamente!")
            print("Ya puedes iniciar sesión con esa cuenta.")

    except sqlite3.Error as error:
        print("\nOcurrió un error:", error)

    finally:
        conexion.close()