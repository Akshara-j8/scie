import re
from typing import Dict, Any

def parse_problem(problem_text: str) -> Dict[str, Any]:
    """
    Simple NLP parser to extract physics parameters from problem text.
    Supports projectile motion problems.
    """
    parsed = {
        "type": "projectile",
        "velocity": None,
        "angle": None,
        "gravity": 9.8,  # default
        "mass": None,
        "height": 0,  # initial height
    }

    # Extract velocity (e.g., "10 m/s", "20 m/s")
    velocity_match = re.search(r'(\d+(?:\.\d+)?)\s*m/s', problem_text, re.IGNORECASE)
    if velocity_match:
        parsed["velocity"] = float(velocity_match.group(1))

    # Extract angle (e.g., "45 degrees", "30°")
    angle_match = re.search(r'(\d+(?:\.\d+)?)\s*(?:degrees?|°)', problem_text, re.IGNORECASE)
    if angle_match:
        parsed["angle"] = float(angle_match.group(1))

    # Extract mass (e.g., "3 kg")
    mass_match = re.search(r'(\d+(?:\.\d+)?)\s*kg', problem_text, re.IGNORECASE)
    if mass_match:
        parsed["mass"] = float(mass_match.group(1))

    # Extract initial height (e.g., "from 5 m height")
    height_match = re.search(r'(\d+(?:\.\d+)?)\s*m\s+height', problem_text, re.IGNORECASE)
    if height_match:
        parsed["height"] = float(height_match.group(1))

    return parsed
