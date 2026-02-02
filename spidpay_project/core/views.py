from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from .models import Wallet, Beneficiary
import re
import json

# 1. PROTECT THE DASHBOARD
# If they are not logged in, send them to the Admin Login page automatically.
@login_required(login_url='/admin/login/?next=/')
def home(request):
    # Now we safely use request.user because we know they are logged in
    wallet, _ = Wallet.objects.get_or_create(user=request.user)
    
    transactions = [
        {'date': '09 December', 'desc': 'Via Ussd-mtn 101ct000000..', 'type': 'Transfer', 'amount': '-5,000.00', 'status': 'debit'},
        {'date': '08 December', 'desc': 'Airtime Purchase', 'type': 'Utility', 'amount': '-1,000.00', 'status': 'debit'},
        {'date': '05 December', 'desc': 'Favour Okoye', 'type': 'Credit', 'amount': '+50,000.00', 'status': 'credit'},
    ]
    
    return render(request, 'home.html', {'wallet': wallet, 'transactions': transactions})

# 2. PROTECT THE AI API
@csrf_exempt
@login_required(login_url='/admin/login/') 
def process_voice(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        transcript = data.get('transcript', '').lower()
        print(f"I HEARD: {transcript}") 

        # We are back to using the REAL logged-in user
        user = request.user
        
        amount_match = re.search(r'\d+', transcript)
        amount = amount_match.group() if amount_match else "5000"

        beneficiaries = Beneficiary.objects.filter(user=user)
        matched_ben = None
        
        for ben in beneficiaries:
            name_parts = ben.account_name.lower().split() 
            if (ben.nickname.lower() in transcript) or \
               (any(part in transcript for part in name_parts)):
                matched_ben = ben
                break
        
        if matched_ben:
            return JsonResponse({
                'status': 'success',
                'message': f"Confirm transfer of ₦{amount}",
                'data': {
                    'bank_name': matched_ben.bank_name,
                    'account_number': matched_ben.account_number,
                    'account_name': matched_ben.account_name
                }
            })
        else:
            return JsonResponse({'status': 'error', 'message': f"Beneficiary not found."})

    return JsonResponse({'status': 'error'})

@csrf_exempt
def execute_transaction(request):
    return JsonResponse({'status': 'success', 'message': 'Transfer Successful!'})