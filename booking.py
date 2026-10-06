# booking.py
from js import document # type: ignore

class BookingEngine:
    SEAT_PRICES = {
        "A1": 250.0, "A2": 250.0, "A3": 250.0, "A4": 250.0, "A5": 250.0,
        "B1": 150.0, "B2": 150.0, "B3": 150.0, "B4": 150.0, "B5": 150.0,
        "C1": 150.0, "C2": 150.0, "C3": 150.0, "C4": 150.0, "C5": 150.0,
    }

    ADDON_PRICES = {
        "Popcorn Large": 8.0,
        "Fountain Soda": 5.0,
        "Movie Combo Pack": 12.0,
        "Nachos Supreme": 7.0,
    }

    def calculate_total(self, selected_seats, selected_addons):
        seat_total = sum(self.SEAT_PRICES.get(seat, 0.0) for seat in selected_seats)
        addon_total = sum(self.ADDON_PRICES.get(addon, 0.0) for addon in selected_addons)
        return seat_total + addon_total

engine = BookingEngine()

def calculate_summary(*args):
    seat_elements = document.querySelectorAll('input[name="seats"]:checked')
    selected_seats = [elem.value for elem in seat_elements]
    
    addon_elements = document.querySelectorAll('input[name="addons"]:checked')
    selected_addons = [elem.value for elem in addon_elements]

    total = engine.calculate_total(selected_seats, selected_addons)

    count_display = document.getElementById("selectedCount")
    price_display = document.getElementById("totalPrice")

    if count_display and price_display:
        count_display.innerText = f"{len(selected_seats)} Seat(s)" if selected_seats else "None"
        price_display.innerText = f"${total:.2f}"

# Attach listeners to checkboxes
checkboxes = document.querySelectorAll('input[type="checkbox"]')
for cb in checkboxes:
    cb.addEventListener("change", calculate_summary)