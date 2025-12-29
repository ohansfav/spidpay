from django.urls import path
from .views import home, about, transfer, login_view

urlpatterns = [
    path('', home, name="home"),
    path('login/', login_view, name="login"),
    path('about/', about, name="about"),
    path('transfer/', transfer, name="transfer"),
]