from django.urls import path
from .views import (
    base, home, about, transfer, login_view, logout_view, signup_view,
    crypto_market, crypto_portfolio, buy_crypto, sell_crypto, landing, credentials
)
from .views import assistant_api

urlpatterns = [
    path('base/', base, name="base"),
    path('', home, name="home"),
    path('landing/', landing, name="landing"),
    path('login/', login_view, name="login"),
    path('signup/', signup_view, name="signup"),
    path('logout/', logout_view, name="logout"),
    path('about/', about, name="about"),
    path('transfer/', transfer, name="transfer"),
    path('crypto/market/', crypto_market, name="crypto_market"),
    path('crypto/portfolio/', crypto_portfolio, name="crypto_portfolio"),
    path('crypto/buy/', buy_crypto, name="buy_crypto"),
    path('crypto/sell/', sell_crypto, name="sell_crypto"),
    path('credentials/', credentials, name='credentials'),
    path('assistant/', assistant_api, name='assistant_api'),
]