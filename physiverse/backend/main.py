from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from parser import parse_problem
from physics import simulate_problem

app = FastAPI(title="PhysiVerse Backend", version="1.0.0")

# Add CORS middleware to allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SimulationRequest(BaseModel):
    problem: str

@app.get("/")
async def root():
    return {"message": "Welcome to PhysiVerse Backend"}

@app.post("/simulate")
async def simulate(request: SimulationRequest):
    try:
        # Parse the problem text
        parsed_data = parse_problem(request.problem)

        # Run physics simulation
        simulation_result = simulate_problem(parsed_data)

        return {
            "parsed": parsed_data,
            "simulation": simulation_result,
            "problem": request.problem
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Simulation failed: {str(e)}")
