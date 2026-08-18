from django.shortcuts import render


def home(request):
    """Games home page with links to each game."""
    return render(request, 'games/home.html')


def chess(request):
    """Simple Chess game page."""
    return render(request, 'games/chess.html')


def snakes_ladders(request):
    """Snakes and Ladders game page."""
    return render(request, 'games/snakes_ladders.html')


def tic_tac_toe(request):
    """Tic-Tac-Toe game page."""
    return render(request, 'games/tic_tac_toe.html')
