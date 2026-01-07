from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from .models import Wallet, Beneficiary
import re
import json

@login_required(login_url='/admin/') # Forces you to login first
def home(request):
    # Get or create a wallet for the logged-in user so the page doesn't crash
    wallet, created = Wallet.objects.get_or_create(user=request.user)
    return render(request, 'home.html', {'wallet': wallet})

@csrf_exempt
def process_voice(request):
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
            # Check Nickname OR parts of the Account Name
            name_parts = ben.account_name.lower().split()
            if (ben.nickname.lower() in transcript) or \
               (any(part in transcript for part in name_parts)):
                matched_ben = ben
                break
        
        if matched_ben:
            # SUCCESS: Return ALL details
            return JsonResponse({
                'status': 'success',
                'message': f"Please confirm transfer of ₦{amount}",
                'data': {
                    'bank_name': matched_ben.bank_name,
                    'account_number': matched_ben.account_number,
                    'account_name': matched_ben.account_name
                }
            })
        else:
            return JsonResponse({
                'status': 'error', 
                'message': f"Beneficiary not found. Please try again."
            })

    return JsonResponse({'status': 'error'})

@csrf_exempt
def execute_transaction(request):
    # This just returns success for the video demo
    return JsonResponse({'status': 'success', 'message': 'Sent!'})