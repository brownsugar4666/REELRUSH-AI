from fastapi import APIRouter

router = APIRouter()

@router.get("/me")
async def read_users_me():
    return {"msg": "Current user endpoint"}
