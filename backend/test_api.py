import requests

b_url = 'http://localhost:8000/api/v1'

def test():
    # 1. Login
    try:
        r = requests.post(f"{b_url}/auth/login", data={"username": "test@example.com", "password": "password"})
        print("Login:", r.status_code, r.text)
    except Exception as e: print("Login failed:", e)

    # 2. Register
    try:
        r = requests.post(f"{b_url}/auth/register", json={"email": "newuser@example.com", "username": "newuser", "password": "password"})
        print("Register:", r.status_code, r.text)
    except Exception as e: print("Register failed:", e)

    # 3. Scan Text
    try:
        r = requests.post(f"{b_url}/scan/text", data={"content": "test scam job offer"})
        print("Scan Text:", r.status_code, r.text[:100])
    except Exception as e: print("Scan Text failed:", e)

    # 4. Scan URL
    try:
        r = requests.post(f"{b_url}/scan/url", data={"url": "example.com"})
        print("Scan URL:", r.status_code, r.text[:100])
    except Exception as e: print("Scan URL failed:", e)

    # 5. Reports
    try:
        r = requests.get(f"{b_url}/reports")
        print("Reports GET:", r.status_code)
    except Exception as e: print("Reports GET failed:", e)

if __name__ == '__main__':
    test()
