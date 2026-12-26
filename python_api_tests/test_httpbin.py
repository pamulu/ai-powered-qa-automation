import os

import requests

BASE_URL = os.getenv("API_BASE_URL", "https://httpbin.org")


def test_get_returns_requested_query_parameter():
    response = requests.get(
        f"{BASE_URL}/get",
        params={"project": "ai-powered-qa-automation"},
        timeout=15,
    )

    assert response.status_code == 200
    assert response.json()["args"]["project"] == "ai-powered-qa-automation"


def test_status_endpoint_returns_404():
    response = requests.get(f"{BASE_URL}/status/404", timeout=15)

    assert response.status_code == 404