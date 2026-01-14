from app.services.llm import run_llm
from app.services.knowledge_base import run_knowledge_base


def run_workflow(workflow: dict, query: str):
    nodes = workflow.get("nodes", [])
    edges = workflow.get("edges", [])

    # Map nodes by id
    node_map = {n["id"]: n for n in nodes}

    # Build adjacency (linear workflow)
    adjacency = {}
    for e in edges:
        adjacency[e["source"]] = e["target"]

    # Find User Query node
    start_node = next(
        n for n in nodes if n["type"] == "userQuery"
    )

    current = start_node["id"]
    context = None
    user_query = query

    while current:
        node = node_map[current]
        node_type = node["type"]

        if node_type == "knowledgeBase":
            context = run_knowledge_base(user_query)

        elif node_type == "llm":
            return run_llm(user_query, context)

        current = adjacency.get(current)

    return "Workflow completed but no LLM node found"

