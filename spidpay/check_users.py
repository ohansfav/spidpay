import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')
django.setup()

from django.contrib.auth.models import User
from pages.models import Account

users = User.objects.all()
print('Users:')
for u in users:
    account = Account.objects.filter(user=u).first()
    if account:
        print(f'{u.username}: PIN={account.pin}')
    else:
        print(f'{u.username}: No account')