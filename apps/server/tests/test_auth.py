import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_healthcheck(client: TestClient) -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_auth_flow(client: TestClient) -> None:
    # Register
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "e2e@moonchat.dev",
            "username": "e2euser",
            "password": "testpass123",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["user"]["username"] == "e2euser"
    access_token = data["access_token"]

    # Get current user
    response = client.get(
        "/api/v1/users/me",
        headers={"Authorization": f"Bearer {access_token}"},
    )
    assert response.status_code == 200
    assert response.json()["username"] == "e2euser"

    # Refresh tokens
    response = client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": data["refresh_token"]},
    )
    assert response.status_code == 200

    # Logout
    response = client.post(
        "/api/v1/auth/logout",
        headers={"Authorization": f"Bearer {access_token}"},
    )
    assert response.status_code == 200


def test_register_duplicate_email(client: TestClient) -> None:
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "dup@moonchat.dev",
            "username": "dupuser",
            "password": "testpass123",
        },
    )
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "dup@moonchat.dev",
            "username": "another",
            "password": "testpass123",
        },
    )
    assert response.status_code == 409


def test_login_wrong_password(client: TestClient) -> None:
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "badpw@moonchat.dev",
            "username": "badpw",
            "password": "correctpass",
        },
    )
    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": "badpw@moonchat.dev",
            "password": "wrongpass",
        },
    )
    assert response.status_code == 401


def test_me_without_auth(client: TestClient) -> None:
    response = client.get("/api/v1/users/me")
    assert response.status_code == 401
