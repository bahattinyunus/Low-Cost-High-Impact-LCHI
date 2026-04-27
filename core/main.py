from core.swarm import SwarmEngine
from core.vision import VisionSystem
import time

class LCHIOrchestrator:
    """
    LCHI Orchestrator: Integrates Swarm, Vision, and C2.
    Follows the 'Functional Austerity' principle.
    """
    def __init__(self):
        print("[*] Initializing LCHI Orchestrator...")
        self.swarm = SwarmEngine(unit_count=12)
        self.vision = VisionSystem()
        self.is_running = False

    def start(self):
        print("[*] LCHI System Online. Monitoring assets...")
        self.is_running = True
        try:
            while self.is_running:
                self.swarm.step()
                detection = self.vision.process_frame()
                
                if detection["detected"]:
                    print(f"[!] ALERT: {detection['label']} detected at {detection['distance_m']}m. Coordinating swarm response...")
                
                # Report status (Minimalist)
                active_units = len([u for u in self.swarm.units if u.status == "active"])
                # print(f"[*] Swarm Status: {active_units} units active.", end="\r")
                
                time.sleep(1)
        except KeyboardInterrupt:
            self.stop()

    def stop(self):
        print("\n[*] LCHI System shutting down safely.")
        self.is_running = False

if __name__ == "__main__":
    orchestrator = LCHIOrchestrator()
    # For demo purposes, we run for a few cycles
    import threading
    t = threading.Thread(target=orchestrator.start)
    t.start()
    time.sleep(5)
    orchestrator.stop()
