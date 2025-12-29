import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')
django.setup()

from django.contrib.auth.models import User
from pages.models import Account

# Check if testuser exists
user, created = User.objects.get_or_create(username='testuser', defaults={'email': 'test@example.com'})
if created:
    user.set_password('password123')  # Not used now, but set
    user.save()
    print('User testuser created')
else:
    print('User testuser already exists')

# Ensure account exists
account, acc_created = Account.objects.get_or_create(user=user, defaults={'pin': '1234'})
if acc_created:
    print('Account created with PIN 1234')
else:
    print(f'Account exists, PIN: {account.pin}')