from django.urls import path

from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('chess/', views.chess, name='chess'),
    path('snakes-ladders/', views.snakes_ladders, name='snakes_ladders'),
    path('tic-tac-toe/', views.tic_tac_toe, name='tic_tac_toe'),
]
