from django.contrib import admin
from .models import Account, Transaction, Cryptocurrency, CryptoPortfolio, CryptoHolding, CryptoTransaction


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ('user', 'account_number', 'balance', 'created_at')
    search_fields = ('user__username', 'account_number')


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('account', 'transaction_type', 'amount', 'timestamp')
    list_filter = ('transaction_type', 'timestamp')
    search_fields = ('account__user__username', 'recipient')


@admin.register(Cryptocurrency)
class CryptocurrencyAdmin(admin.ModelAdmin):
    list_display = ('symbol', 'name', 'current_price', 'price_change_24h', 'updated_at')
    list_filter = ('symbol',)
    search_fields = ('symbol', 'name')


@admin.register(CryptoPortfolio)
class CryptoPortfolioAdmin(admin.ModelAdmin):
    list_display = ('account', 'created_at', 'updated_at')
    search_fields = ('account__user__username',)


@admin.register(CryptoHolding)
class CryptoHoldingAdmin(admin.ModelAdmin):
    list_display = ('portfolio', 'cryptocurrency', 'quantity', 'average_buy_price')
    list_filter = ('cryptocurrency',)
    search_fields = ('portfolio__account__user__username',)


@admin.register(CryptoTransaction)
class CryptoTransactionAdmin(admin.ModelAdmin):
    list_display = ('portfolio', 'cryptocurrency', 'transaction_type', 'quantity', 'total_amount', 'timestamp')
    list_filter = ('transaction_type', 'timestamp', 'status')
    search_fields = ('portfolio__account__user__username',)
