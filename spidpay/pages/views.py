from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.contrib.auth import login, logout, update_session_auth_hash
from django.contrib.auth.models import User
from .models import Account, Transaction, Cryptocurrency, CryptoPortfolio, CryptoHolding, CryptoTransaction
from django.db import transaction as db_transaction
from decimal import Decimal
import json
import random
import string
from django.utils import timezone
from datetime import timedelta
from django.http import JsonResponse
from django.conf import settings
import os

# Create your views here.
def base(request):
    return render(request, "pages/base.html") 

# Landing page for unauthenticated users
def landing(request):
    if request.user.is_authenticated:
        return redirect('home')
    return render(request, "pages/landing.html")

# @login_required
def home(request):
    # Redirect unauthenticated users to landing page
    if not request.user.is_authenticated:
        return redirect('landing')
    
    account = None
    recent_transactions = []
    crypto_portfolio = None
    portfolio_value = 0
    total_balance = 0
    
    if request.user.is_authenticated:
        account = Account.objects.filter(user=request.user).first()
        try:
            recent_transactions = Transaction.objects.filter(account=account).order_by('-timestamp')[:5] if account else []
        except:
            recent_transactions = []
        
        # Get crypto portfolio
        try:
            crypto_portfolio = CryptoPortfolio.objects.get(account=account)
            holdings = crypto_portfolio.holdings.all()
            portfolio_value = sum(h.get_current_value() for h in holdings)
        except:
            crypto_portfolio = None
            holdings = []
        
        # Calculate total balance
        if account:
            total_balance = account.balance + portfolio_value
    
    cryptocurrencies = Cryptocurrency.objects.all()[:5]
    
    context = {
        "account": account,
        "recent_transactions": recent_transactions,
        "crypto_portfolio": crypto_portfolio,
        "portfolio_value": portfolio_value,
        "total_balance": total_balance,
        # mark older users so template can simplify UI
        "is_legacy_user": (request.user.is_authenticated and (timezone.now() - request.user.date_joined) >= timedelta(days=365)),
        # minimal_nav tells base template to hide marketing links and compact the footer
        "minimal_nav": True,
        "cryptocurrencies": cryptocurrencies,
    }
    return render(request, "pages/home.html", context)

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

def signup_view(request):
    """Create new account with user and bank account."""
    if request.user.is_authenticated:
        return redirect('home')
    
    if request.method == 'POST':
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        # Validation
        if not username or not email or not password:
            messages.error(request, 'All fields are required.')
            return render(request, 'pages/signup.html')
        
        if password != confirm_password:
            messages.error(request, 'Passwords do not match.')
            return render(request, 'pages/signup.html')
        
        if len(password) < 6:
            messages.error(request, 'Password must be at least 6 characters.')
            return render(request, 'pages/signup.html')
        
        if User.objects.filter(username=username).exists():
            messages.error(request, 'Username already taken.')
            return render(request, 'pages/signup.html')
        
        if User.objects.filter(email=email).exists():
            messages.error(request, 'Email already registered.')
            return render(request, 'pages/signup.html')
        
        try:
            with db_transaction.atomic():
                # Create User
                user = User.objects.create_user(
                    username=username,
                    email=email,
                    password=password
                )
                
                # Generate account number and PIN
                account_number = ''.join(random.choices(string.digits, k=10))
                pin = ''.join(random.choices(string.digits, k=4))
                
                # Create Account with starting balance
                Account.objects.create(
                    user=user,
                    account_number=account_number,
                    pin=pin,
                    balance=Decimal('0.00')
                )
                
                messages.success(request, f'Account created successfully! Your PIN is: {pin}. Please save it securely.')
                login(request, user)
                return redirect('home')
        
        except Exception as e:
            messages.error(request, f'Error creating account: {str(e)}')
            return render(request, 'pages/signup.html')
    
    return render(request, 'pages/signup.html')

# @login_required
def transfer(request):
    if not request.user.is_authenticated:
        return redirect('login')
    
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

def logout_view(request):
    logout(request)
    return redirect('home')


def credentials(request):
    """Secure credentials page - shows masked password and allows password change."""
    if not request.user.is_authenticated:
        return redirect('login')

    user = request.user

    if request.method == 'POST':
        current = request.POST.get('current_password')
        new = request.POST.get('new_password')
        confirm = request.POST.get('confirm_password')

        if not user.check_password(current):
            messages.error(request, 'Current password is incorrect.')
            return redirect('credentials')

        if not new or new != confirm:
            messages.error(request, 'New passwords do not match or are empty.')
            return redirect('credentials')

        user.set_password(new)
        user.save()
        update_session_auth_hash(request, user)
        messages.success(request, 'Password updated successfully.')
        return redirect('credentials')

    context = {
        'username': user.username,
        'email': user.email,
        'has_password': user.has_usable_password(),
    }
    return render(request, 'pages/credentials.html', context)


def crypto_market(request):
    """Display cryptocurrency market overview"""
    cryptocurrencies = Cryptocurrency.objects.all().order_by('-market_cap')
    context = {
        "cryptocurrencies": cryptocurrencies,
    }
    return render(request, "pages/crypto_market.html", context)


def crypto_portfolio(request):
    """Display user's crypto portfolio"""
    if not request.user.is_authenticated:
        return redirect('login')
    
    account = Account.objects.filter(user=request.user).first()
    if not account:
        return redirect('login')
    
    try:
        portfolio = CryptoPortfolio.objects.get(account=account)
        holdings = portfolio.holdings.all()
        transactions = portfolio.crypto_transactions.all()[:10]
    except:
        portfolio = None
        holdings = []
        transactions = []
    
    context = {
        "account": account,
        "portfolio": portfolio,
        "holdings": holdings,
        "transactions": transactions,
    }
    return render(request, "pages/crypto_portfolio.html", context)


def buy_crypto(request):
    """Buy cryptocurrency"""
    if not request.user.is_authenticated:
        return redirect('login')
    
    account = Account.objects.filter(user=request.user).first()
    if not account:
        return redirect('login')
    
    cryptocurrencies = Cryptocurrency.objects.all()
    
    if request.method == 'POST':
        crypto_id = request.POST.get('cryptocurrency')
        quantity = request.POST.get('quantity')
        
        try:
            crypto = Cryptocurrency.objects.get(id=crypto_id)
            quantity = Decimal(quantity)
            
            if quantity <= 0:
                messages.error(request, 'Invalid quantity.')
                return redirect('buy_crypto')
            
            total_cost = quantity * crypto.current_price
            
            if account.balance < total_cost:
                messages.error(request, f'Insufficient balance. Need ₦{total_cost} but have ₦{account.balance}.')
                return redirect('buy_crypto')
            
            with db_transaction.atomic():
                # Deduct from account balance
                account.balance -= total_cost
                account.save()
                
                # Get or create portfolio
                portfolio, _ = CryptoPortfolio.objects.get_or_create(account=account)
                
                # Update or create holding
                holding, created = CryptoHolding.objects.get_or_create(
                    portfolio=portfolio,
                    cryptocurrency=crypto
                )
                
                if created:
                    holding.quantity = quantity
                    holding.average_buy_price = crypto.current_price
                else:
                    # Recalculate average buy price
                    total_value = (holding.quantity * holding.average_buy_price) + total_cost
                    holding.quantity += quantity
                    holding.average_buy_price = total_value / holding.quantity
                
                holding.save()
                
                # Create transaction record
                CryptoTransaction.objects.create(
                    portfolio=portfolio,
                    cryptocurrency=crypto,
                    transaction_type='buy',
                    quantity=quantity,
                    price_per_unit=crypto.current_price,
                    total_amount=total_cost,
                    fee=Decimal('0'),
                    description=f'Bought {quantity} {crypto.symbol}'
                )
            
            messages.success(request, f'Successfully bought {quantity} {crypto.symbol} for ₦{total_cost}')
            return redirect('crypto_portfolio')
        except ValueError:
            messages.error(request, 'Invalid input.')
            return redirect('buy_crypto')
    
    context = {
        "account": account,
        "cryptocurrencies": cryptocurrencies,
    }
    return render(request, "pages/buy_crypto.html", context)


def sell_crypto(request):
    """Sell cryptocurrency"""
    if not request.user.is_authenticated:
        return redirect('login')
    
    account = Account.objects.filter(user=request.user).first()
    if not account:
        return redirect('login')
    
    try:
        portfolio = CryptoPortfolio.objects.get(account=account)
        holdings = portfolio.holdings.all()
    except:
        portfolio = None
        holdings = []
    
    if request.method == 'POST':
        holding_id = request.POST.get('holding')
        quantity = request.POST.get('quantity')
        
        if not portfolio:
            messages.error(request, 'Portfolio not found.')
            return redirect('sell_crypto')
        
        try:
            holding = CryptoHolding.objects.get(id=holding_id, portfolio=portfolio)
            quantity = Decimal(quantity)
            
            if quantity <= 0 or quantity > holding.quantity:
                messages.error(request, 'Invalid quantity.')
                return redirect('sell_crypto')
            
            crypto = holding.cryptocurrency
            proceeds = quantity * crypto.current_price
            
            with db_transaction.atomic():
                # Add proceeds to account balance
                account.balance += proceeds
                account.save()
                
                # Update holding
                holding.quantity -= quantity
                if holding.quantity == 0:
                    holding.delete()
                else:
                    holding.save()
                
                # Create transaction record
                CryptoTransaction.objects.create(
                    portfolio=portfolio,
                    cryptocurrency=crypto,
                    transaction_type='sell',
                    quantity=quantity,
                    price_per_unit=crypto.current_price,
                    total_amount=proceeds,
                    fee=Decimal('0'),
                    description=f'Sold {quantity} {crypto.symbol}'
                )
            
            messages.success(request, f'Successfully sold {quantity} {crypto.symbol} for ₦{proceeds}')
            return redirect('crypto_portfolio')
        except ValueError:
            messages.error(request, 'Invalid input.')
            return redirect('sell_crypto')
    
    context = {
        "account": account,
        "holdings": holdings,
    }
    return render(request, "pages/sell_crypto.html", context) 


def assistant_api(request):
    """Friendly assistant API with SpidPay knowledge base."""
    q = request.POST.get('q') or request.GET.get('q') or ''
    q_lower = q.lower()

    # Knowledge base of SpidPay features and FAQs
    faq_kb = {
        'what is spidpay': "SpidPay is an advanced fintech platform that combines secure banking with crypto trading. We offer instant transfers, real-time balances, multi-currency support, and seamless crypto portfolio management.",
        'features': "SpidPay features include: smart wallets (manage multiple wallets), instant transfers, real-time balance tracking, crypto trading (buy/sell), portfolio management, secure credentials, and 24/7 access.",
        'transfer': "To transfer money, go to the 'Send' action on your dashboard. Enter the recipient's account number and the amount. Your balance must have sufficient funds. Transfers are instant.",
        'how do i transfer': "To transfer money, go to the 'Send' action on your dashboard. Enter the recipient's account number and the amount. Your balance must have sufficient funds. Transfers are instant.",
        'crypto': "You can buy and sell cryptocurrencies on SpidPay. Visit the Market section to see available assets, then use the 'Buy' or 'Sell' actions to trade. Your holdings are tracked in your Portfolio.",
        'buy crypto': "To buy crypto, click the 'Buy' button on your dashboard. Select a cryptocurrency, enter the quantity, and confirm. The amount will be deducted from your cash balance.",
        'sell crypto': "To sell crypto, click the 'Sell' button. Select a holding from your portfolio, enter the quantity you want to sell, and confirm. Proceeds will be added to your cash balance.",
        'portfolio': "Your Portfolio shows all your crypto holdings, their current values, and your transaction history. Visit Portfolio to see detailed insights into your investments.",
        'help': "I can help you with questions about SpidPay features, transfers, crypto trading, your account, and more. Try asking: 'What is SpidPay?', 'How do I transfer?', 'How do I buy crypto?', or 'What is my balance?'",
        'market': "The Market section displays all available cryptocurrencies with their current prices, 24-hour price changes, and market stats. Explore the market to find assets you want to trade.",
        'security': "SpidPay prioritizes your security. Your password is encrypted, and we never store plaintext credentials. Use the Credentials page to securely manage your account password.",
        'account': "Your account shows your cash balance, crypto portfolio value, and recent transactions. All your financial data is displayed on your dashboard.",
    }

    # Check if question matches FAQ
    for key, answer in faq_kb.items():
        if key in q_lower:
            return JsonResponse({'answer': answer})

    # Quick authenticated answers for balance/account info
    if request.user.is_authenticated:
        account = Account.objects.filter(user=request.user).first()
        if account:
            if 'balance' in q_lower or 'how much' in q_lower or 'money' in q_lower:
                answer = f"Your cash balance is ₦{account.balance:.2f}."
                try:
                    portfolio = CryptoPortfolio.objects.get(account=account)
                    pv = sum(h.get_current_value() for h in portfolio.holdings.all())
                    answer += f" Your crypto portfolio is valued at approximately ₦{pv:.2f}."
                except Exception:
                    pass
                return JsonResponse({'answer': answer})
            
            if 'account number' in q_lower or 'account' in q_lower:
                return JsonResponse({'answer': f"Your account number is {account.account_number}. Use this to receive transfers from other users."})

    # Fallback: suggest popular questions
    fallback = (
        "I couldn't find a direct answer. Here are some questions I can help with: "
        "'What is SpidPay?', 'How do I transfer?', 'How do I buy crypto?', 'What is my balance?', 'Features', 'Security', 'Help'. "
        "Feel free to ask any of these!"
    )
    return JsonResponse({'answer': fallback})