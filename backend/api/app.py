if __package__ in (None, ''):
    import sys
    from pathlib import Path

    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from flightRoutes import flightroutes
import random
from flask import Flask, jsonify, request
from flask_cors import CORS
from backend.main.player import Player
from backend.database.database_connection import database_connect

app = Flask(__name__)
CORS(app)


@app.route('/api/player', methods=['POST'])
def create_player():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'A JSON object is required'}), 400

    screen_name = data.get('screen_name')
    if not screen_name:
        return jsonify({'error': 'Screen name is required'}), 400

    route = random.choice(list(flightroutes.keys()))
    start_location = flightroutes[route][0]

    player = Player(screen_name=screen_name, id=None, pisteet=0,
                    location=start_location, route=route)

    if player.checkPlayerExists():
        return jsonify({'error': 'Player with this screen name already exists'}), 400

    player.createPlayer()
    player_data = player.getPlayerData()

    if not player_data:
        return jsonify({'error': 'Player could not be loaded after creation'}), 500

    return jsonify(player_data), 201


@app.route('/api/player/<int:player_id>', methods=['GET'])
def get_player(player_id):
    player = Player(screen_name=None, id=player_id)
    player_data = player.getPlayerData()

    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

    return jsonify(player_data), 200


@app.route('/api/players', methods=['GET'])
def get_all_players():
    players_data = Player.getAllPlayers()

    if not players_data:
        return jsonify({'error': 'No players found'}), 404

    return jsonify(players_data), 200


def get_airport_data(icao):
    connect = database_connect()
    try:
        cursor = connect.cursor(dictionary=True)
        try:
            select_sql = (
                "SELECT airport.ident, airport.name, airport.municipality, country.name AS country "
                "FROM airport LEFT JOIN country ON airport.iso_country = country.iso_country "
                "WHERE airport.ident = %s"
            )
            cursor.execute(select_sql, (icao,))
            return cursor.fetchone()
        finally:
            cursor.close()
    finally:
        connect.close()


@app.route('/api/airport/<icao>', methods=['GET'])
def get_airport(icao):
    airport = get_airport_data(icao.upper())
    if not airport:
        return jsonify({'error': 'Airport not found'}), 404

    return jsonify(airport), 200


@app.route('/api/player/<int:player_id>/fly', methods=['POST'])
def fly_to_next_airport(player_id):
    player = Player(screen_name=None, id=player_id)
    player_data = player.getPlayerData()
    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

    route_number = player_data['route']
    route = flightroutes.get(route_number)
    if not route:
        return jsonify({'error': 'Player has no route'}), 400

    location = player_data['location']
    current_index = route.index(location) if location in route else 0

    if current_index >= len(route) - 1:
        return jsonify({'error': 'Route already finished', 'finished': True}), 400

    next_location = route[current_index + 1]

    player.setLocation(next_location)

    return jsonify({
        'from': get_airport_data(location),
        'to': get_airport_data(next_location),
        'is_last': next_location == route[-1],
    }), 200


@app.route('/api/player/<int:player_id>/addPoints', methods=['POST'])
def add_points(player_id):
    player = Player(screen_name=None, id=player_id)
    player_data = player.getPlayerData()
    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

    data = request.get_json(silent=True) or {}
    points_to_add = data.get('points', 0)

    if type(points_to_add) is not int or points_to_add < 0:
        return jsonify({'error': 'Points must be a non-negative integer'}), 400

    new_points = player_data['pisteet'] + points_to_add
    player.updatePlayer(player_data['screen_name'], new_points,
                        player_data['location'], player_data['route'])

    return jsonify({'player': player.getPlayerData()}), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)
