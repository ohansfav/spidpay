from django.urls import path
<<<<<<< HEAD
from .views import home, about, transfer, login_view
=======
from .views import base, home, about
>>>>>>> ea33043bc1260662e6b0611486297dc64c3379b5

urlpatterns = [
    path('base/', base, name="base"),
    path('', home, name="home"),
    path('login/', login_view, name="login"),
    path('about/', about, name="about"),
    path('transfer/', transfer, name="transfer"),
]