from django.contrib import admin
from .models import GameResult


@admin.register(GameResult)
class GameResultAdmin(admin.ModelAdmin):
    list_display = ('player_name', 'game', 'result', 'score', 'played_at')
    list_filter = ('game', 'result', 'played_at')
    search_fields = ('player_name', 'game', 'result')
    ordering = ('-played_at',)
    readonly_fields = ('played_at',)
