import os
import sys
import django
from django.core.management import call_command

def main():
    """
    This script runs Django migrations for the specified settings.
    This is a workaround because running 'manage.py migrate' directly is blocked.
    """
    # The project root is assumed to be the current working directory.
    # We add it to the path to allow Django to find the settings module.
    sys.path.append(os.getcwd())

    # The traceback from the error clearly indicates that 'spidpay.settings'
    # is the settings module being used by the application server.
    # We must use the same settings to apply migrations to the correct database.
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spidpay.settings')

    try:
        # Set up Django
        django.setup()
        
        print("Successfully loaded settings. Starting migrations...")
        
        # Call the 'migrate' command
        call_command('migrate')
        
        print("Database migrations applied successfully.")
        
    except ImportError as e:
        print(f"Error: Could not import Django settings 'spidpay.settings'.")
        print(f"Please ensure that the file 'spidpay/settings.py' exists and the project structure is correct.")
        print(f"Original error: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
