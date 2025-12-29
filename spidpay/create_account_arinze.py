import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')
django.setup()

from django.contrib.auth.models import User
from pages.models import Account

user = User.objects.get(username='arinze')
account, created = Account.objects.get_or_create(user=user, defaults={'pin': '1234'})
if created:
    print('Account created for arinze with PIN 1234')
else:
    print(f'Account exists for arinze, PIN: {account.pin}')