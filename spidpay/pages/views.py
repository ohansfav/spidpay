from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.contrib.auth import login
from .models import Account, Transaction
from django.db import transaction as db_transaction

# Create your views here.
<<<<<<< HEAD
@login_required
=======
def base(request):
    return render(request, "pages/base.html") 

>>>>>>> ea33043bc1260662e6b0611486297dc64c3379b5
def home(request):
    account = Account.objects.filter(user=request.user).first()
    try:
        recent_transactions = Transaction.objects.filter(account=account).order_by('-timestamp')[:5] if account else []
    except:
        recent_transactions = []
    return render(request, "pages/home.html", {"account": account, "recent_transactions": recent_transactions})

def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        pin = request.POST.get('pin')
        try:
            account = Account.objects.get(user__username=username, pin=pin)
            login(request, account.user)
            return redirect('home')
        except Account.DoesNotExist:
            messages.error(request, 'Invalid username or PIN.')
    return render(request, "pages/login.html")

@login_required
def transfer(request):
    account = Account.objects.filter(user=request.user).first()
    if request.method == 'POST':
        recipient_account = request.POST.get('recipient_account')
        amount = request.POST.get('amount')
        try:
            amount = float(amount)
            if amount <= 0:
                messages.error(request, 'Invalid amount.')
                return redirect('transfer')
            if account.balance < amount:
                messages.error(request, 'Insufficient balance.')
                return redirect('transfer')
            
            recipient = Account.objects.filter(account_number=recipient_account).first()
            if not recipient:
                messages.error(request, 'Recipient account not found.')
                return redirect('transfer')
            
            with db_transaction.atomic():
                account.balance -= amount
                recipient.balance += amount
                account.save()
                recipient.save()
                
                Transaction.objects.create(
                    account=account,
                    transaction_type='transfer',
                    amount=amount,
                    recipient=recipient_account,
                    description=f'Transfer to {recipient.user.username}'
                )
                Transaction.objects.create(
                    account=recipient,
                    transaction_type='deposit',
                    amount=amount,
                    description=f'Received from {request.user.username}'
                )
            
            messages.success(request, f'Successfully transferred ₦{amount} to {recipient_account}.')
            return redirect('home')
        except ValueError:
            messages.error(request, 'Invalid amount.')
    
    return render(request, "pages/transfer.html", {"account": account})

def about(request):
    return render(request, "pages/about.html") 