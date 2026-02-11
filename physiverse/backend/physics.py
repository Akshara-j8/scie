import math
from typing import List, Dict, Any

def calculate_projectile_trajectory(velocity: float, angle: float, gravity: float = 9.8, height: float = 0, time_steps: int = 100) -> Dict[str, Any]:
    """
    Calculate projectile motion trajectory.
    Returns x, y positions over time, max height, range, etc.
    """
    # Convert angle to radians
    angle_rad = math.radians(angle)

    # Initial velocities
    vx = velocity * math.cos(angle_rad)
    vy = velocity * math.sin(angle_rad)

    # Time of flight (when y=0 again)
    if height == 0:
        time_of_flight = (2 * vy) / gravity
    else:
        # Quadratic formula for time when y=0
        discriminant = vy**2 + 2 * gravity * height
        if discriminant < 0:
            time_of_flight = 0
        else:
            time_of_flight = (vy + math.sqrt(discriminant)) / gravity

    # Max height
    max_height = height + (vy**2) / (2 * gravity)

    # Range
    range_distance = vx * time_of_flight

    # Generate trajectory points
    time_points = [i * time_of_flight / time_steps for i in range(time_steps + 1)]
    x_points = [vx * t for t in time_points]
    y_points = [height + vy * t - 0.5 * gravity * t**2 for t in time_points]

    return {
        "time": time_points,
        "x": x_points,
        "y": y_points,
        "max_height": max_height,
        "range": range_distance,
        "time_of_flight": time_of_flight,
        "velocity_x": vx,
        "velocity_y_initial": vy,
    }

def simulate_problem(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simulate based on parsed problem data.
    """
    if parsed_data["type"] == "projectile":
        return calculate_projectile_trajectory(
            velocity=parsed_data["velocity"] or 10,
            angle=parsed_data["angle"] or 45,
            gravity=parsed_data["gravity"],
            height=parsed_data["height"]
        )
    else:
        return {"error": "Unsupported problem type"}
