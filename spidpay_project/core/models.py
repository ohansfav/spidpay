from django.db import models
from django.contrib.auth.models import User

class Wallet(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    # Default balance 50,000 for the "Wow" factor in the demo
    balance = models.DecimalField(max_digits=12, decimal_places=2, default=50000.00)

    def __str__(self):
        return f"{self.user.username}'s Wallet"

class Beneficiary(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    nickname = models.CharField(max_length=50) # e.g. "Arinze"
    account_name = models.CharField(max_length=100) # e.g. "Francis Arinze Okoye"
    account_number = models.CharField(max_length=10)
    bank_name = models.CharField(max_length=50)

    def __str__(self):
        return self.nickname