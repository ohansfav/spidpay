from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Wallet, Beneficiary
import re
import json
from datetime import datetime

def home(request):
    # Get the wallet (Create if not exists)
    wallet, _ = Wallet.objects.get_or_create(user=request.user)
    
    # Fake Transaction Data for the UI
    transactions = [
        {'date': '09 December', 'desc': 'Via Ussd-mtn 101ct000000..', 'type': 'Transfer', 'amount': '-5,000.00', 'status': 'debit'},
        {'date': '08 December', 'desc': 'Airtime Purchase', 'type': 'Utility', 'amount': '-1,000.00', 'status': 'debit'},
        {'date': '05 December', 'desc': 'Francis Okoye', 'type': 'Credit', 'amount': '+50,000.00', 'status': 'credit'},
    ]
    
    return render(request, 'home.html', {'wallet': wallet, 'transactions': transactions})

@csrf_exempt
def process_voice(request):
    # ... (Keep your existing smart logic here) ...
    # This part remains exactly the same as the previous step
    if request.method == 'POST':
        data = json.loads(request.body)
        transcript = data.get('transcript', '').lower()
        print(f"I HEARD: {transcript}") 

        # 1. FIND AMOUNT
        amount_match = re.search(r'\d+', transcript)
        amount = amount_match.group() if amount_match else "5000"

        # 2. FIND BENEFICIARY
        beneficiaries = Beneficiary.objects.filter(user=request.user)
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