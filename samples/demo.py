from dataclasses import dataclass

@dataclass
class Session:
    name: str
    minutes: int = 90

    def is_late(self, hour: int) -> bool:
        return hour >= 23 or hour < 4  # night owl

print(f"{Session('flow').is_late(2)}")
