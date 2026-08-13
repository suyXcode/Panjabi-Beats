import urllib.request
import re
import json

url = "https://www.youtube.com/playlist?list=PLelDP4PHOWJg"
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9'
}

req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
    
    # Try to find ytInitialData JSON
    pattern = r'var ytInitialData\s*=\s*(\{.*?\});'
    match = re.search(pattern, html)
    if not match:
        # Try another pattern
        pattern = r'window\["ytInitialData"\]\s*=\s*(\{.*?\});'
        match = re.search(pattern, html)
        
    if match:
        data_str = match.group(1)
        data = json.loads(data_str)
        
        # Save raw data to a json file to inspect it
        with open("yt_data.json", "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
            
        print("Successfully saved ytInitialData to yt_data.json")
    else:
        print("ytInitialData not found in HTML")
        # Save html to debug
        with open("page.html", "w", encoding="utf-8") as f:
            f.write(html)
except Exception as e:
    print("Error:", e)
