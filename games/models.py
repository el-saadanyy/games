from django.db import models


class GameResult(models.Model):
    """Stores the outcome and score of played games."""

    player_name = models.CharField(max_length=100, verbose_name="Player Name")
    game = models.CharField(max_length=50, verbose_name="Game")
    result = models.CharField(max_length=50, verbose_name="Result")
    score = models.IntegerField(default=0, verbose_name="Score")
    played_at = models.DateTimeField(auto_now_add=True, verbose_name="Played At")

    class Meta:
        ordering = ['-played_at']
        verbose_name = "Game Result"
        verbose_name_plural = "Game Results"

    def __str__(self):
        return f"{self.player_name} - {self.game} ({self.result})"
