from django.db import models
from django.contrib.auth.models import User
from decimal import Decimal


class Account(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    account_number = models.CharField(max_length=20, unique=True)
    balance = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    pin = models.CharField(max_length=4)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.account_number}"


class Transaction(models.Model):
    TRANSACTION_TYPES = [
        ('deposit', 'Deposit'),
        ('withdrawal', 'Withdrawal'),
        ('transfer', 'Transfer'),
    ]

    account = models.ForeignKey(Account, on_delete=models.CASCADE, related_name='transactions')
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    amount = models.DecimalField(max_digits=15, decimal_places=2)
    recipient = models.CharField(max_length=20, null=True, blank=True)
    description = models.CharField(max_length=255, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.account.user.username} - {self.transaction_type} - {self.amount}"


class Cryptocurrency(models.Model):
    CRYPTO_CHOICES = [
        ('BTC', 'Bitcoin'),
        ('ETH', 'Ethereum'),
        ('BNB', 'Binance Coin'),
        ('ADA', 'Cardano'),
        ('SOL', 'Solana'),
        ('XRP', 'Ripple'),
        ('DOGE', 'Dogecoin'),
        ('USDT', 'Tether'),
        ('USDC', 'USD Coin'),
        ('MATIC', 'Polygon'),
    ]
    
    symbol = models.CharField(max_length=10, unique=True, choices=CRYPTO_CHOICES)
    name = models.CharField(max_length=100)
    current_price = models.DecimalField(max_digits=15, decimal_places=2)
    price_change_24h = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    market_cap = models.DecimalField(max_digits=20, decimal_places=2, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['symbol']
        verbose_name_plural = 'Cryptocurrencies'

    def __str__(self):
        return f"{self.symbol} - {self.name}"


class CryptoPortfolio(models.Model):
    account = models.OneToOneField(Account, on_delete=models.CASCADE, related_name='crypto_portfolio')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Crypto Portfolio - {self.account.user.username}"


class CryptoHolding(models.Model):
    portfolio = models.ForeignKey(CryptoPortfolio, on_delete=models.CASCADE, related_name='holdings')
    cryptocurrency = models.ForeignKey(Cryptocurrency, on_delete=models.PROTECT)
    quantity = models.DecimalField(max_digits=20, decimal_places=8)
    average_buy_price = models.DecimalField(max_digits=15, decimal_places=2)
    acquired_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('portfolio', 'cryptocurrency')

    def __str__(self):
        return f"{self.portfolio.account.user.username} - {self.cryptocurrency.symbol}"

    def get_current_value(self):
        return self.quantity * self.cryptocurrency.current_price


class CryptoTransaction(models.Model):
    TRANSACTION_TYPES = [
        ('buy', 'Buy'),
        ('sell', 'Sell'),
        ('transfer', 'Transfer'),
        ('receive', 'Receive'),
    ]

    portfolio = models.ForeignKey(CryptoPortfolio, on_delete=models.CASCADE, related_name='crypto_transactions')
    cryptocurrency = models.ForeignKey(Cryptocurrency, on_delete=models.PROTECT)
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    quantity = models.DecimalField(max_digits=20, decimal_places=8)
    price_per_unit = models.DecimalField(max_digits=15, decimal_places=2)
    total_amount = models.DecimalField(max_digits=15, decimal_places=2)
    fee = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    recipient_address = models.CharField(max_length=255, null=True, blank=True)
    description = models.CharField(max_length=255, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    status = models.CharField(
        max_length=20,
        choices=[('pending', 'Pending'), ('completed', 'Completed'), ('failed', 'Failed')],
        default='completed'
    )

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.portfolio.account.user.username} - {self.transaction_type} {self.quantity} {self.cryptocurrency.symbol}"
