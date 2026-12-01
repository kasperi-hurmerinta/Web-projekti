import random
from flightRoutes import flightroutes

if __package__ in (None, ''):
    import sys
    from pathlib import Path

    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from flask import Flask, jsonify, request
from flask_cors import CORS
from backend.main.player import Player

app = Flask(__name__)
CORS(app)

@app.route('/api/player', methods=['POST'])
def create_player():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'A JSON object is required'}), 400

    screen_name = data.get('screen_name')

    route = random.choice(list(flightroutes.keys()))
    correct_route = Player.current_player.setRoute(route)

    if not screen_name:
        return jsonify({'error': 'Screen name is required'}), 400
    player = Player(screen_name=screen_name, id=None, pisteet=0, location="EFHK", route=correct_route)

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
    player.updatePlayer(screen_name, pisteet, location)
    player_data = player.getPlayerData()
    if not player_data:
        return jsonify({'error': 'Player not found'}), 404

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

if __name__ == '__main__':
    app.run(debug=True, port=5000)