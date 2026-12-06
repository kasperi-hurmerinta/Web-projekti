from backend.database.database_connection import database_connect


class Player:
    current_player = None

    def __init__(self, screen_name, id=None, pisteet=0, location="EFHK", route=0):
        self.screen_name = screen_name
        self.id = id
        self.score = pisteet
        self.location = location
        self.route = route

    def createPlayer(self):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                insert_sql = "INSERT INTO game (screen_name, pisteet, location, route) VALUES (%s, %s, %s, %s)"
                cursor.execute(insert_sql, (self.screen_name,
                               self.score, self.location, self.route))
                connect.commit()
                self.id = cursor.lastrowid
            finally:
                cursor.close()
        finally:
            connect.close()

    def addScore(self, score):
        self.score += score
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                update_sql = "UPDATE game SET pisteet = %s WHERE id = %s"
                cursor.execute(update_sql, (self.score, self.id))
                connect.commit()
            finally:
                cursor.close()
        finally:
            connect.close()

    def setLocation(self, location):
        self.location = location
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                update_sql = "UPDATE game SET location = %s WHERE id = %s"
                cursor.execute(update_sql, (location, self.id))
                connect.commit()
            finally:
                cursor.close()
        finally:
            connect.close()

    def setScore(self):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                pull_score_sql = "SELECT pisteet FROM game WHERE id = %s"
                cursor.execute(pull_score_sql, (self.id,))
                result = cursor.fetchone()
            finally:
                cursor.close()
        finally:
            connect.close()
        self.score = result[0] if result else 0

    def setRoute(self, route):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                update_sql = "UPDATE game SET route = %s WHERE id = %s"
                cursor.execute(update_sql, (route, self.id))
                connect.commit()
            finally:
                cursor.close()
        finally:
            connect.close()
        self.route = route

    def getScore(self):
        return self.score

    def getLocation(self):
        return self.location

    def getRoute(self):
        return self.route

    def getPlayerData(self):
        connect = database_connect()
        try:
            cursor = connect.cursor(dictionary=True)
            try:
                select_sql = "SELECT * FROM game WHERE id = %s"
                cursor.execute(select_sql, (self.id,))
                return cursor.fetchone()
            finally:
                cursor.close()
        finally:
            connect.close()

    def updatePlayer(self, screen_name, pisteet, location, route):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                update_sql = "UPDATE game SET screen_name = %s, pisteet = %s, location = %s, route = %s WHERE id = %s"
                cursor.execute(
                    update_sql, (screen_name, pisteet, location, route, self.id))
                connect.commit()
            finally:
                cursor.close()
        finally:
            connect.close()

    def deletePlayer(self):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                delete_sql = "DELETE FROM game WHERE id = %s"
                cursor.execute(delete_sql, (self.id,))
                connect.commit()
                return cursor.rowcount > 0
            finally:
                cursor.close()
        finally:
            connect.close()

    def checkPlayerExists(self):
        connect = database_connect()
        try:
            cursor = connect.cursor()
            try:
                select_sql = "SELECT COUNT(*) FROM game WHERE screen_name = %s"
                cursor.execute(select_sql, (self.screen_name,))
                result = cursor.fetchone()
                return result is not None and result[0] > 0
            finally:
                cursor.close()
        finally:
            connect.close()

    @staticmethod
    def getAllPlayers():
        connect = database_connect()
        try:
            cursor = connect.cursor(dictionary=True)
            try:
                select_sql = "SELECT * FROM game"
                cursor.execute(select_sql)
                return cursor.fetchall()
            finally:
                cursor.close()
        finally:
            connect.close()
