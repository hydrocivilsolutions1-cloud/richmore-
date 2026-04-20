#!/usr/bin/env python3
"""
Richmore Campaign Website - Deployment Helper
==============================================
This script helps validate, optimize, and deploy the campaign website.

Author: Richmore Campaign Team
Version: 1.0.0
Date: February 2025
"""

import os
import json
import http.server
import socketserver
from pathlib import Path
import webbrowser
import argparse

# ANSI color codes for terminal output
class Colors:
    HEADER = '\033[95m'
    BLUE = '\033[94m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_banner():
    """Display campaign banner"""
    banner = f"""
{Colors.HEADER}{Colors.BOLD}
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║     RICHMORE FOR BSU PRESIDENT - DEPLOYMENT HELPER        ║
║     Leadership You Can Trust. A Future You Deserve.       ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
{Colors.ENDC}
    """
    print(banner)

def validate_files():
    """Validate that all required files exist"""
    print(f"\n{Colors.BLUE}[INFO] Validating website files...{Colors.ENDC}")
    
    required_files = [
        'index.html',
        'Style.css',
        'Script.js',
        'Config.json'
    ]
    
    missing_files = []
    for file in required_files:
        if os.path.exists(file):
            print(f"  {Colors.GREEN}[OK]{Colors.ENDC} {file} - Found")
        else:
            print(f"  {Colors.RED}[FAIL]{Colors.ENDC} {file} - Missing")
            missing_files.append(file)
    
    if missing_files:
        print(f"\n{Colors.RED}[ERROR] Validation failed! Missing files: {', '.join(missing_files)}{Colors.ENDC}")
        return False
    else:
        print(f"\n{Colors.GREEN}[SUCCESS] All required files are present!{Colors.ENDC}")
        return True

def validate_config():
    """Validate configuration file"""
    print(f"\n{Colors.BLUE}[INFO] Validating configuration...{Colors.ENDC}")
    
    try:
        with open('Config.json', 'r', encoding='utf-8') as f:
            config = json.load(f)
        
        # Check required sections
        required_sections = ['campaign', 'website', 'manifesto', 'values']
        for section in required_sections:
            if section in config:
                print(f"  {Colors.GREEN}[OK]{Colors.ENDC} {section} section - Valid")
            else:
                print(f"  {Colors.RED}[FAIL]{Colors.ENDC} {section} section - Missing")
                return False
        
        print(f"\n{Colors.GREEN}[SUCCESS] Configuration is valid!{Colors.ENDC}")
        return True
        
    except json.JSONDecodeError as e:
        print(f"\n{Colors.RED}[ERROR] Invalid JSON in Config.json: {e}{Colors.ENDC}")
        return False
    except FileNotFoundError:
        print(f"\n{Colors.RED}[ERROR] Config.json not found!{Colors.ENDC}")
        return False

def check_html_structure():
    """Basic HTML structure validation"""
    print(f"\n{Colors.BLUE}[INFO] Checking HTML structure...{Colors.ENDC}")
    
    try:
        with open('index.html', 'r', encoding='utf-8') as f:
            html_content = f.read()
        
        checks = {
            'DOCTYPE': '<!DOCTYPE html>' in html_content,
            'HTML tag': '<html' in html_content,
            'Head section': '<head>' in html_content,
            'Body section': '<body>' in html_content,
            'Title tag': '<title>' in html_content,
            'Meta viewport': 'viewport' in html_content,
            'CSS link': 'Style.css' in html_content,
            'JS script': 'Script.js' in html_content
        }
        
        all_passed = True
        for check, passed in checks.items():
            if passed:
                print(f"  {Colors.GREEN}✓{Colors.ENDC} {check}")
            else:
                print(f"  {Colors.RED}✗{Colors.ENDC} {check}")
                all_passed = False
        
        if all_passed:
            print(f"\n{Colors.GREEN}✅ HTML structure is valid!{Colors.ENDC}")
        else:
            print(f"\n{Colors.YELLOW}⚠ Some HTML checks failed. Review the file.{Colors.ENDC}")
        
        return all_passed
        
    except FileNotFoundError:
        print(f"\n{Colors.RED}❌ index.html not found!{Colors.ENDC}")
        return False

def get_file_sizes():
    """Display file sizes"""
    print(f"\n{Colors.BLUE}📊 File sizes:{Colors.ENDC}")
    
    files = ['index.html', 'Style.css', 'Script.js']
    total_size = 0
    
    for file in files:
        if os.path.exists(file):
            size = os.path.getsize(file)
            total_size += size
            size_kb = size / 1024
            print(f"  • {file}: {size_kb:.2f} KB")
    
    print(f"\n  {Colors.BOLD}Total size: {total_size / 1024:.2f} KB{Colors.ENDC}")
    
    if total_size / 1024 < 500:
        print(f"  {Colors.GREEN}[OK] Website is lightweight and fast!{Colors.ENDC}")
    else:
        print(f"  {Colors.YELLOW}[WARNING] Consider optimizing for faster loading{Colors.ENDC}")

def start_local_server(port=8000):
    """Start a local development server"""
    print(f"\n{Colors.BLUE}[START] Starting local development server...{Colors.ENDC}")
    
    Handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", port), Handler) as httpd:
            url = f"http://localhost:{port}"
            print(f"\n{Colors.GREEN}[SUCCESS] Server running at: {Colors.BOLD}{url}{Colors.ENDC}")
            print(f"{Colors.YELLOW}[MOBILE] Access from mobile: http://<your-ip>:{port}{Colors.ENDC}")
            print(f"\n{Colors.BOLD}Press Ctrl+C to stop the server{Colors.ENDC}\n")
            
            # Open browser
            webbrowser.open(url)
            
            # Serve forever
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n\n{Colors.YELLOW}Server stopped.{Colors.ENDC}")
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"\n{Colors.RED}[ERROR] Port {port} is already in use. Try another port.{Colors.ENDC}")
            print(f"Usage: python deploy.py --server --port <PORT_NUMBER>")
        else:
            print(f"\n{Colors.RED}[ERROR] Error starting server: {e}{Colors.ENDC}")

def display_deployment_guide():
    """Display deployment instructions"""
    guide = f"""
{Colors.HEADER}{Colors.BOLD}DEPLOYMENT GUIDE{Colors.ENDC}

{Colors.BLUE}Option 1: GitHub Pages (FREE){Colors.ENDC}
1. Create a GitHub account (if you don't have one)
2. Create a new repository named: richmore-campaign
3. Upload all files to the repository
4. Go to Settings > Pages
5. Select main branch as source
6. Your site will be live at: https://username.github.io/richmore-campaign

{Colors.BLUE}Option 2: Netlify (FREE){Colors.ENDC}
1. Visit: https://netlify.com
2. Sign up for free account
3. Drag and drop your project folder
4. Get instant URL: https://random-name.netlify.app
5. Optional: Connect custom domain

{Colors.BLUE}Option 3: Vercel (FREE){Colors.ENDC}
1. Visit: https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Auto-deploy on every commit
5. Get URL: https://project-name.vercel.app

{Colors.BLUE}Option 4: Traditional Web Hosting{Colors.ENDC}
1. Purchase domain (e.g., richmoreforbsu.com)
2. Get hosting plan (Bluehost, HostGator, etc.)
3. Upload files via FTP
4. Configure domain DNS
5. Enable HTTPS/SSL

{Colors.GREEN}[GOAL] Recommended for Students: GitHub Pages or Netlify{Colors.ENDC}
Both are FREE, easy to use, and professional!

{Colors.YELLOW}[TIP] Need Help?{Colors.ENDC}
Check README.md for detailed instructions.
    """
    print(guide)

def display_promotion_tips():
    """Display tips for promoting the website"""
    tips = f"""
{Colors.HEADER}{Colors.BOLD}WEBSITE PROMOTION TIPS{Colors.ENDC}

{Colors.BLUE}1. Social Media Strategy{Colors.ENDC}
   • Share on Facebook, Twitter, Instagram
   • Post screenshots with compelling quotes
   • Use hashtags: #VoteRichmore #BSU2025 #BundaLeadership
   • Tag fellow students and organizations

{Colors.BLUE}2. QR Codes{Colors.ENDC}
   • Generate QR code linking to website
   • Add to printed posters and flyers
   • Students can scan and visit instantly
   • Tools: qr-code-generator.com

{Colors.BLUE}3. WhatsApp Groups{Colors.ENDC}
   • Share in class groups
   • Post in department channels
   • Create campaign broadcast list
   • Share website updates regularly

{Colors.BLUE}4. Email Campaigns{Colors.ENDC}
   • Add website link to email signature
   • Send weekly updates to supporters
   • Include website in event invitations

{Colors.BLUE}5. Campus Activities{Colors.ENDC}
   • Mention website during debates
   • Include URL on all campaign materials
   • Demo website at campaign events
   • Show mobile-friendly version

{Colors.BLUE}6. Word of Mouth{Colors.ENDC}
   • Encourage supporters to share
   • Ask for testimonials
   • Create shareable content
   • Make it easy to spread the message

{Colors.GREEN}[GOAL] Target: Get 80% of students to visit the website!{Colors.ENDC}
    """
    print(tips)

def run_full_check():
    """Run all validation checks"""
    print_banner()
    
    checks = [
        ("Files", validate_files),
        ("Configuration", validate_config),
        ("HTML Structure", check_html_structure)
    ]
    
    all_passed = True
    for name, check_func in checks:
        if not check_func():
            all_passed = False
    
    get_file_sizes()
    
    if all_passed:
        print(f"\n{Colors.GREEN}{Colors.BOLD}[DONE] ALL CHECKS PASSED!{Colors.ENDC}")
        print(f"{Colors.GREEN}Your website is ready for deployment!{Colors.ENDC}\n")
    else:
        print(f"\n{Colors.YELLOW}{Colors.BOLD}[WARNING] Some checks failed. Please review and fix.{Colors.ENDC}\n")

def main():
    """Main function"""
    parser = argparse.ArgumentParser(
        description='Richmore Campaign Website - Deployment Helper'
    )
    
    parser.add_argument(
        '--check',
        action='store_true',
        help='Run validation checks'
    )
    
    parser.add_argument(
        '--server',
        action='store_true',
        help='Start local development server'
    )
    
    parser.add_argument(
        '--port',
        type=int,
        default=8000,
        help='Port for development server (default: 8000)'
    )
    
    parser.add_argument(
        '--deploy-guide',
        action='store_true',
        help='Show deployment guide'
    )
    
    parser.add_argument(
        '--promo-tips',
        action='store_true',
        help='Show website promotion tips'
    )
    
    args = parser.parse_args()
    
    # If no arguments, show banner and menu
    if not any(vars(args).values()):
        print_banner()
        print(f"{Colors.BOLD}Available Commands:{Colors.ENDC}")
        print(f"  python deploy.py --check          # Validate website files")
        print(f"  python deploy.py --server         # Start local server")
        print(f"  python deploy.py --deploy-guide   # Show deployment guide")
        print(f"  python deploy.py --promo-tips     # Show promotion tips")
        print(f"\n{Colors.YELLOW}[TIP] Run --check first to validate everything!{Colors.ENDC}\n")
        return
    
    if args.check:
        run_full_check()
    
    if args.deploy_guide:
        display_deployment_guide()
    
    if args.promo_tips:
        display_promotion_tips()
    
    if args.server:
        # Make sure files are valid first
        if not validate_files():
            print(f"\n{Colors.RED}Cannot start server. Fix missing files first.{Colors.ENDC}")
            return
        start_local_server(args.port)

if __name__ == "__main__":
    main()