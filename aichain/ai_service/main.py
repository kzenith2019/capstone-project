from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from classifier import TxClassifier
from synthetic_data import generate_synthetic_dataset
from routes.classify import router as classify_router
from routes.summary import router as summary_router
from routes.rules_route import router as rules_router

app = FastAPI(title="AI Blockchain Classifier")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

classifier = TxClassifier()

@app.on_event("startup")
async def startup():
    X, y = generate_synthetic_dataset()
    classifier.train(X, y)
    print("Classifier trained and ready.")

app.include_router(classify_router)
app.include_router(summary_router)
app.include_router(rules_router)
