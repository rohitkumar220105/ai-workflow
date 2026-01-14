import requests


class SerpService:
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key

    def search(self, query: str) -> dict:
        # Placeholder: connect to a SERP API.
        return {"query": query, "results": []}
