#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')
django.setup()

from django.contrib.auth.models import User
from pages.models import Account
import random
import string

# Create superuser
user, created = User.objects.get_or_create(
    username='admin',
    defaults={
        'is_staff': True,
        'is_superuser': True,
    }
)

if created:
    user.set_password('admin')
    user.save()
    print('✓ Superuser created: admin / admin')
else:
    user.set_password('admin')
    user.save()
    print('✓ Superuser password updated: admin / admin')

# Create Account for admin user if it doesn't exist
account, created = Account.objects.get_or_create(
    user=user,
    defaults={
        'account_number': ''.join(random.choices(string.digits, k=12)),
        'balance': 50000.00,
        'pin': '1234',
    }
)

if created:
    print(f'✓ Account created for admin with balance: ₦50000.00')
else:
    print(f'✓ Admin account already exists')

print('Admin setup complete!')
