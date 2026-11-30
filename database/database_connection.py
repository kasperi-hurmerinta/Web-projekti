import mysql.connector

def database_connect():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="metropoliarb",
        database="flight_game"
    )