# pyrefly: ignore [missing-import]
from django.shortcuts import render


def home(request):
    """
    Games hub home page.
    Supplies dynamic game catalog and site metadata for DTL rendering.
    """
    games_list = [
        {
            'id': 1,
            'title': 'Simple Chess',
            'slug': 'chess',
            'url_name': 'chess',
            'category': 'strategy',
            'players': '2 Players (Local)',
            'difficulty': 'medium',
            'description': 'Classic 8x8 strategy board game with turn-based piece movements and king capture win condition.',
            'icon': '♟️',
            'featured': True,
            'tags': ['Strategy', 'Turn-Based', '8x8 Board'],
        },
        {
            'id': 2,
            'title': 'Snakes and Ladders',
            'slug': 'snakes-ladders',
            'url_name': 'snakes_ladders',
            'category': 'board game',
            'players': '2 Players (Turn-based)',
            'difficulty': 'casual',
            'description': 'Roll the dice, race across a 100-tile grid, climb ladders for shortcuts, and dodge slippery snakes to reach 100.',
            'icon': '🎲',
            'featured': False,
            'tags': ['Dice', 'Multiplayer', 'Race to 100'],
        },
        {
            'id': 3,
            'title': 'Tic-Tac-Toe',
            'slug': 'tic-tac-toe',
            'url_name': 'tic_tac_toe',
            'category': 'classic',
            'players': '2 Players (X vs O)',
            'difficulty': 'easy',
            'description': 'Quick-fire 3x3 alignment duel. Place your marks strategically to complete 3 in a row horizontally, vertically, or diagonally.',
            'icon': '⚔️',
            'featured': True,
            'tags': ['Quick Play', 'Puzzle', '3x3 Grid'],
        },
    ]

    context = {
        'site_info': {
            'site_title': 'Django Games Hub',
            'tagline': 'Interactive browser games crafted with Django, DTL, and modern CSS/JS.',
            'lab_label': 'Lab 2: DTL & Static Files',
        },
        'games': games_list,
        'featured_count': sum(1 for g in games_list if g['featured']),
    }
    return render(request, 'games/home.html', context)


def chess(request):
    """Simple Chess game page view with dynamic instructions and metadata."""
    context = {
        'game_title': 'Simple Chess',
        'game_tagline': '8x8 Turn-Based Strategic Board Game',
        'difficulty': 'medium',
        'players_mode': '2 Players (White vs Black)',
        'category': 'strategy',
        'rules': [
            'White moves first. Click any white piece to reveal highlighted possible target squares.',
            'Basic movement rules for Pawns, Knights, Bishops, Rooks, Queens, and Kings are enforced.',
            'Pawns that reach the opposite side of the board automatically promote to Queens.',
            'Capture the enemy King to claim victory!',
        ],
    }
    return render(request, 'games/chess.html', context)


def snakes_ladders(request):
    """Snakes and Ladders game page view with dynamic instructions and metadata."""
    context = {
        'game_title': 'Snakes and Ladders',
        'game_tagline': '100-Square Classic Multiplayer Race',
        'difficulty': 'casual',
        'players_mode': '2 Players (Turn-Based)',
        'category': 'board game',
        'rules': [
            'Players take turns rolling a 6-sided die to advance across the 100-cell board.',
            'Landing on the bottom of a ladder advances you immediately to its top.',
            'Landing on the head of a snake slides you back down to its tail.',
            'The first player to reach square 100 with an exact roll wins the game.',
        ],
    }
    return render(request, 'games/snakes_ladders.html', context)


def tic_tac_toe(request):
    """Tic-Tac-Toe game page view with dynamic instructions and metadata."""
    context = {
        'game_title': 'Tic-Tac-Toe',
        'game_tagline': 'Classic 3x3 Grid Duel',
        'difficulty': 'easy',
        'players_mode': '2 Players (X vs O)',
        'category': 'classic',
        'rules': [
            'Player X starts the game. Click an empty square to place your symbol.',
            'Players alternate turns placing X and O marks.',
            'Connect three marks horizontally, vertically, or diagonally to win.',
            'If all 9 squares are filled with no 3-in-a-row, the game ends in a draw.',
        ],
    }
    return render(request, 'games/tic_tac_toe.html', context)
