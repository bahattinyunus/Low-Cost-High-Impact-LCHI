import random
import time
from dataclasses import dataclass
from typing import List, Tuple

@dataclass
class LCHIUnit:
    id: str
    position: Tuple[float, float]
    status: str = "active"
    battery: float = 100.0

class SwarmEngine:
    """
    LCHI Swarm Engine: Implements decentralized command and control (C2).
    Nodes communicate peer-to-peer to stabilize the front and identify targets.
    """
    def __init__(self, unit_count: int = 10):
        self.units = [
            LCHIUnit(id=f"LCHI-{i:03d}", position=(random.uniform(0, 100), random.uniform(0, 100)))
            for i in range(unit_count)
        ]
    
    def step(self):
        """Simulate one step of decentralized coordination."""
        for unit in self.units:
            if unit.status == "active":
                # decentralized movement: move towards average swarm position with noise
                avg_x = sum(u.position[0] for u in self.units) / len(self.units)
                avg_y = sum(u.position[1] for u in self.units) / len(self.units)
                
                dx = (avg_x - unit.position[0]) * 0.05 + random.uniform(-1, 1)
                dy = (avg_y - unit.position[1]) * 0.05 + random.uniform(-1, 1)
                
                unit.position = (unit.position[0] + dx, unit.position[1] + dy)
                unit.battery -= 0.1
                
                if unit.battery <= 0:
                    unit.status = "depleted"
                    print(f"[!] Unit {unit.id} depleted battery.")

    def get_swarm_status(self):
        return [
            {"id": u.id, "pos": u.position, "status": u.status, "battery": round(u.battery, 1)}
            for u in self.units
        ]

if __name__ == "__main__":
    engine = SwarmEngine(5)
    for _ in range(10):
        engine.step()
        print(engine.get_swarm_status())
        time.sleep(0.5)
