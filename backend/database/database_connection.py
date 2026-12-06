# from database.database_connection import database_connect - käyttäkää tätä kun kutsutte sitä saatanan tietokantaa

import os
# import mysql.connector
import mariadb
from dotenv import load_dotenv

load_dotenv()

db_user = os.getenv("DB_USER")
db_password = os.getenv("DB_PASSWORD")
db_host = os.getenv("DB_HOST")
db_name = os.getenv("DB_NAME")


def database_connect():
    return mariadb.connect(
        host=db_host,
        user=db_user,
        password=db_password,
        database=db_name
    )
