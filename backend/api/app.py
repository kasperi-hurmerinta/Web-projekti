from flightRoutes import flightroutes

if __package__ in (None, ''):
    import sys
    from pathlib import Path

    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from flask import Flask, jsonify, request
from flask_cors import CORS
from backend.main.player import Player
from backend.database.database_connection import database_connect

app = Flask(__name__)
CORS(app)

FIRST_ROUTE = min(flightroutes)
LAST_ROUTE = max(flightroutes)

@app.route('/api/player', methods=['POST'])
def create_player():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'A JSON object is required'}), 400

    screen_name = data.get('screen_name')

    route = FIRST_ROUTE

    if not screen_name:
        return jsonify({'error': 'Screen name is required'}), 400
    player = Player(screen_name=screen_name, id=None, pisteet=0, location="EFHK", route=route)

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

@app.route('/api/player/<int:player_id>', methods=['PUT'])
def update_player(player_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'A JSON object is required'}), 400

    screen_name = data.get('screen_name')
    pisteet = data.get('pisteet')
    location = data.get('location')

    player = Player(screen_name=screen_name, id=player_id)
    player_data = player.getPlayerData()
    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

    player.updatePlayer(
        screen_name if screen_name is not None else player_data['screen_name'],
        pisteet if pisteet is not None else player_data['pisteet'],
        location if location is not None else player_data['location'],
        data.get('route', player_data['route']),
    )
    player_data = player.getPlayerData()

    return jsonify(player_data), 200

@app.route('/api/player/<int:player_id>', methods=['DELETE'])
def delete_player(player_id):
    player = Player(screen_name=None, id=player_id)
    if not player.deletePlayer():
        return jsonify({'error': 'Player not found'}), 404

    return jsonify({'message': 'Player deleted successfully'}), 200


@app.route('/api/players', methods=['GET'])
def get_all_players():
    players_data = Player.getAllPlayers()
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

    if current_index < len(route) - 1:
        next_location = route[current_index + 1]
    elif route_number < LAST_ROUTE:
        route_number += 1
        next_location = flightroutes[route_number][1]
    else:
        return jsonify({'error': 'Route already finished', 'finished': True}), 400

    next_route = flightroutes[route_number]

    data = request.get_json(silent=True) or {}
    pisteet = data.get('pisteet', player_data['pisteet'])
    player.updatePlayer(player_data['screen_name'], pisteet, next_location, route_number)

    return jsonify({
        'player': player.getPlayerData(),
        'from': get_airport_data(location),
        'to': get_airport_data(next_location),
        'route': route_number,
        'route_count': LAST_ROUTE,
        'new_route': route_number != player_data['route'],
        'is_last': route_number == LAST_ROUTE and next_location == next_route[-1],
    }), 200

@app.route('/api/player/<int:player_id>/addPoints', methods=['POST'])
def add_points(player_id):
    player = Player(screen_name=None, id=player_id)
    player_data = player.getPlayerData()
    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

    data = request.get_json(silent=True) or {}
    points_to_add = data.get('points', 0)

    if not isinstance(points_to_add, int) or points_to_add < 0:
        return jsonify({'error': 'Points must be a non-negative integer'}), 400

    new_points = player_data['pisteet'] + points_to_add
    player.updatePlayer(player_data['screen_name'], new_points, player_data['location'], player_data['route'])

    return jsonify({'player': player.getPlayerData()}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)