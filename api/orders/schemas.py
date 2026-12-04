# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
from pydantic import BaseModel


class OrderParams(BaseModel):
    pair: str
    qty: float
    price: float
