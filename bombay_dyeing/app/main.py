from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import get_settings
from app.routers import auth
from app.routers.master import trial_balance_group as tbg_router
from app.routers.master import ledger_account as la_router
from app.routers.master import product_group as pg_router
from app.routers.master import sub_group as sg_router
from app.routers.master import item as item_router
from app.routers.master import member as member_router
from app.routers.master import salesman as salesman_router
from app.routers.master import scheme as scheme_router
from app.routers.master import purchase_party as pp_router
from app.routers.master import sale_party as sp_router
from app.routers.master import narration as narration_router
from app.routers.master import reminder as reminder_router
from app.routers.master import cheque_book as cb_router

settings = get_settings()

app = FastAPI(
    title=settings.APP_NAME,
    description="Showroom Management System — Maanasa Bombay Dyeing",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth.router)
app.include_router(tbg_router.router)
app.include_router(la_router.router)
app.include_router(pg_router.router)
app.include_router(sg_router.router)
app.include_router(item_router.router)
app.include_router(member_router.router)
app.include_router(salesman_router.router)
app.include_router(scheme_router.router)
app.include_router(pp_router.router)
app.include_router(sp_router.router)
app.include_router(narration_router.router)
app.include_router(reminder_router.router)
app.include_router(cb_router.router)


@app.get("/", tags=["Health"])
def health_check():
    return {
        "status": "running",
        "app": settings.APP_NAME,
        "version": "1.0.0"
    }
