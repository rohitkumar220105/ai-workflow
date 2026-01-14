from fastapi import APIRouter
from pydantic import BaseModel
from app.services.workflow_executor import run_workflow

router = APIRouter(prefix="/workflow", tags=["Workflow"])


class WorkflowRequest(BaseModel):
    workflow: dict
    query: str


@router.post("/run")
def run_workflow_endpoint(request: WorkflowRequest):
    result = run_workflow(
        workflow=request.workflow,
        query=request.query
    )
    return {"response": result}
