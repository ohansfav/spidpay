import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')
django.setup()

from django.contrib.auth.models import User
from pages.models import Account

# Retrieve all users
users = User.objects.all()
print('Users:')
for u in users:
    account = Account.objects.filter(user=u).first()
    if account:
        print(f'{u.username}: PIN={account.pin}') # Assuming 'pin' is an attribute of the Account model
    else:
        print(f'{u.username}: No account')