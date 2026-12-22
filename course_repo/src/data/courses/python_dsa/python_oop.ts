import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'oop_demo.py', snippet: '' };
const PY_CLASSES = 'https://docs.python.org/3/tutorial/classes.html';

function makeOopLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pydsa-python-oop',
    order,
    title,
    shortTitle,
    duration: blogDoc.readTime,
    tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [],
    nodes: [],
    edges: [],
    steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const PYTHON_OOP_MODULE: Module = {
  id: 'pydsa-python-oop',
  order: 6,
  title: 'Object-Oriented Python (OOP)',
  shortTitle: 'OOP in Python',
  description:
    'Design clean, maintainable Python programs using classes, encapsulation, inheritance, polymorphism, and abstraction — culminating in a complete multi-file Movie Reservation System.',
  tone: 'lavender',
  lessons: [
    makeOopLesson(
      'py-oop-foundations',
      1,
      'Classes, Objects, __init__, Static/Class Vars & @classmethod',
      'Classes, __init__ & Methods',
      'Blueprints vs independent instances, class vs instance variables, @classmethod alternative constructors, @staticmethod helpers, __str__, and del.',
      {
        sectionLabel: 'OOP in Python',
        notebookPath: '01_PythonTutorial/03_AdvancePython/21_Oops_part1.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Think of a class as an architectural blueprint and each object as a real house built from it: every house has its own paint color (instance attribute), yet they share the same building code (class attribute).',
          'Using __init__ guarantees an object starts fully initialized the instant it is created — eliminating bugs from forgetting a separate set_details() call.',
        ],
        table: {
          headers: ['Method Type', 'First Arg', 'Best Used For'],
          rows: [
            ['Instance method', 'self', 'Reads or mutates a specific object’s state'],
            ['@classmethod', 'cls', 'Alternative constructors (from_string) or class-wide counters'],
            ['@staticmethod', '(none)', 'Pure utility helper logically grouped inside the class'],
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Two Class-Variable Gotchas',
          body: '1) Assigning obj.school = "New" creates a brand-new INSTANCE variable shadowing the class variable — mutate via ClassName.school to change all instances. 2) Calling a helper without @staticmethod on an instance raises TypeError because Python auto-passes self.',
        },
        codeExamples: [
          {
            filename: 'book_and_student_oop.py',
            label: 'Book (@classmethod) & Student',
            snippet: `class Book:
    library = "Central Tech Library"  # shared class variable

    def __init__(self, title: str, pages: int) -> None:
        self.title = title            # independent instance variables
        self.pages = pages

    @classmethod
    def from_string(cls, raw: str) -> "Book":
        title, pages = raw.split("-")
        return cls(title.strip(), int(pages.strip()))

    @staticmethod
    def is_long(pages: int) -> bool:
        return pages > 300

    def __str__(self) -> str:
        return f"'{self.title}' ({self.pages}p) @ {self.library}"

class AtmAccount:
    __counter = 1001  # private class counter

    def __init__(self, owner: str, balance: float) -> None:
        self.id = f"ACC{AtmAccount.__counter}"
        AtmAccount.__counter += 1
        self.owner = owner
        self.balance = balance

    @staticmethod
    def next_id() -> int:
        return AtmAccount.__counter

if __name__ == "__main__":
    raw = input("Book as 'Title - Pages' (default Designing Data - 616): ").strip() or "Designing Data - 616"
    b1 = Book.from_string(raw)
    b2 = Book("Clean Code", 280)
    b2.pages = 290  # independent state; b1 is unaffected
    print(b1, "| Long?", Book.is_long(b1.pages))
    print(b2, "| Long?", Book.is_long(b2.pages))
    a1, a2 = AtmAccount("Alex", 500), AtmAccount("Maya", 900)
    print(a1.id, a2.id, "| Next ID:", AtmAccount.next_id())`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Classes Tutorial', url: PY_CLASSES },
        ],
      }
    ),

    makeOopLesson(
      'py-oop-encapsulation',
      2,
      'Encapsulation, Name Mangling, @property & Introspection',
      'Encapsulation & @property',
      'Protect invariants with private attributes, understand Python’s "consenting adults" philosophy (_var vs __var mangling), @property getters/setters, and dir()/vars().',
      {
        sectionLabel: 'OOP in Python',
        notebookPath: '01_PythonTutorial/03_AdvancePython/22_Oops_part2.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Python follows the philosophy "We are all consenting adults here": unlike Java/C++ compiler-enforced private fields, Python relies on naming conventions and name mangling — plus @property for clean validation without breaking dot-access syntax.',
        ],
        table: {
          headers: ['Prefix', 'Level', 'Runtime Behavior'],
          rows: [
            ['balance', 'Public', 'Open read/write everywhere'],
            ['_balance', 'Protected (convention)', 'Still accessible; signals "internal use only"'],
            ['__balance', 'Private (name mangling)', 'Renamed to _ClassName__balance to avoid accidental clash'],
          ],
        },
        codeExamples: [
          {
            filename: 'encapsulation_atm.py',
            label: 'Private ATM, @property & Introspection',
            snippet: `class PrivateAtm:
    def __init__(self, pin: str, balance: float) -> None:
        self.__pin = pin              # mangled to _PrivateAtm__pin
        self._balance = balance       # internal convention

    @property
    def balance(self) -> float:
        return self._balance

    @balance.setter
    def balance(self, amount: float) -> None:
        if amount < 0:
            raise ValueError("Balance cannot be negative")
        self._balance = amount

    def withdraw(self, pin: str, amount: float) -> str:
        if pin != self.__pin:
            return "Invalid PIN"
        if amount > self._balance:
            return "Insufficient funds"
        self._balance -= amount
        return f"Dispensed \${amount:.2f} | Remaining: \${self._balance:.2f}"

if __name__ == "__main__":
    atm = PrivateAtm("1234", 1000.0)
    entered_pin = input("Enter PIN (default 1234): ").strip() or "1234"
    amt = float(input("Withdraw amount (default 250): ").strip() or "250")
    print(atm.withdraw(entered_pin, amt))
    print("Property getter:", atm.balance)
    print("Object __dict__ keys:", list(vars(atm).keys()))
    print("Mangled access proof:", atm._PrivateAtm__pin)  # proves Python isn't strictly locked!
    print("Safe getattr fallback:", getattr(atm, "non_existent", "N/A"))`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Private Variables & Mangling', url: `${PY_CLASSES}#private-variables` },
        ],
      }
    ),

    makeOopLesson(
      'py-oop-inheritance-polymorphism',
      3,
      'Aggregation, Inheritance, MRO (Diamond), super() & Polymorphism',
      'Inheritance, MRO & Polymorphism',
      'Has-A vs Is-A relationships, C3 Linearization MRO for the diamond problem, super() chaining, duck typing, and method overriding.',
      {
        sectionLabel: 'OOP in Python',
        notebookPath: '01_PythonTutorial/03_AdvancePython/22_Oops_part2.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Choose Aggregation ("Has-A": a Service holds a Logger object) when parts can swap or live independently. Choose Inheritance ("Is-A": Admin is a User) when a subtype truly extends shared behavior.',
          'For multiple inheritance ("diamond problem"), Python uses C3 Linearization (__mro__) so each base class runs in a single predictable order via super().',
        ],
        diagram: {
          caption: 'Diamond inheritance MRO in Python: D -> B -> C -> A -> object.',
          steps: [
            { id: 'd', label: 'class D(B, C)', sublabel: '1st checked', detail: 'Method lookup starts on D itself.', tone: 'sage' },
            { id: 'b', label: 'B(A)', sublabel: '2nd checked', detail: 'Leftmost base class checked next.', tone: 'sky' },
            { id: 'c', label: 'C(A)', sublabel: '3rd checked', detail: 'Sibling checked BEFORE shared ancestor A!', tone: 'amber' },
            { id: 'a', label: 'A', sublabel: '4th checked', detail: 'Common ancestor runs exactly once.', tone: 'stone' },
          ],
        },
        codeExamples: [
          {
            filename: 'mro_and_polymorphism.py',
            label: 'Diamond MRO, Aggregation & Duck Typing',
            snippet: `class Logger:
    def log(self, msg: str) -> None:
        print(f"[LOG] {msg}")

class BaseHandler:
    def handle(self) -> str:
        return "Base"

class AuthMixin(BaseHandler):
    def handle(self) -> str:
        return "Auth -> " + super().handle()

class RateLimitMixin(BaseHandler):
    def handle(self) -> str:
        return "RateLimit -> " + super().handle()

class ApiHandler(AuthMixin, RateLimitMixin):
    def __init__(self, logger: Logger) -> None:
        self.logger = logger  # Aggregation ("Has-A")

    def handle(self) -> str:
        chain = "Api -> " + super().handle()
        self.logger.log(chain)
        return chain

# Duck typing: no shared parent class required!
class DiskStore:
    def save(self, data: str) -> str: return f"Saved '{data}' to disk"

class S3Store:
    def save(self, data: str) -> str: return f"Uploaded '{data}' to S3"

def persist_all(stores, payload: str) -> None:
    for store in stores:
        print(" ", store.save(payload))

if __name__ == "__main__":
    handler = ApiHandler(Logger())
    handler.handle()
    print("MRO:", [cls.__name__ for cls in ApiHandler.__mro__])
    print("isinstance(handler, BaseHandler):", isinstance(handler, BaseHandler))
    print("issubclass(ApiHandler, AuthMixin):", issubclass(ApiHandler, AuthMixin))
    msg = input("Payload to persist (default config.json): ").strip() or "config.json"
    persist_all([DiskStore(), S3Store()], msg)`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Multiple Inheritance & super()', url: `${PY_CLASSES}#multiple-inheritance` },
        ],
      }
    ),

    makeOopLesson(
      'py-oop-dunder-abc',
      4,
      'Dunder Methods (Fraction), __eq__/__hash__ & Abstraction (ABC)',
      'Dunders & ABC Abstraction',
      'Overload operators (+, -, *, /, ==, str, len) cleanly via dunder methods, avoid the __eq__/__hash__ trap, and enforce contracts with abc.ABC & @abstractmethod.',
      {
        sectionLabel: 'OOP in Python',
        notebookPath: '01_PythonTutorial/03_AdvancePython/22_Oops_part2.ipynb',
        difficulty: 'Advanced',
        readTime: '5 min read',
        leadParagraphs: [
          'Dunder ("double underscore") methods plug your classes directly into Python’s built-in syntax — a + b invokes a.__add__(b), str(x) invokes x.__str__(), and len(x) invokes x.__len__().',
          'Abstraction via abc.ABC lets you define strict contracts (including Template Method workflows and @abstractproperty) so incomplete subclasses fail immediately at instantiation time.',
        ],
        callout: {
          kind: 'warning',
          title: 'The __eq__ / __hash__ Gotcha',
          body: 'Overriding __eq__ automatically sets __hash__ = None! That makes instances unhashable (cannot put them in a set or dict key) until you explicitly define a matching __hash__.',
        },
        codeExamples: [
          {
            filename: 'fraction_dunders.py',
            label: 'Chainable Fraction Operator Overloading',
            snippet: `from math import gcd

class Fraction:
    def __init__(self, num: int, den: int) -> None:
        if den == 0:
            raise ZeroDivisionError("Denominator cannot be zero")
        g = gcd(num, den)
        self.num = num // g
        self.den = den // g

    def __str__(self) -> str:
        return f"{self.num}/{self.den}"

    def __add__(self, other: "Fraction") -> "Fraction":
        return Fraction(self.num * other.den + other.num * self.den, self.den * other.den)

    def __mul__(self, other: "Fraction") -> "Fraction":
        return Fraction(self.num * other.num, self.den * other.den)

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Fraction): return NotImplemented
        return self.num == other.num and self.den == other.den

    def __hash__(self) -> int:
        return hash((self.num, self.den))

if __name__ == "__main__":
    f1, f2, f3 = Fraction(1, 2), Fraction(1, 3), Fraction(1, 6)
    print("Chained sum:", f1 + f2 + f3)  # returns Fraction so chaining works!
    print("Product:    ", f1 * f2)
    print("Equal 2/4?  ", f1 == Fraction(2, 4))
    print("In a set:   ", len({f1, Fraction(2, 4), f2}), "unique fractions")`,
          },
          {
            filename: 'abc_template_method.py',
            label: 'ABC Shapes & Template Method',
            snippet: `from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...

    @abstractmethod
    def perimeter(self) -> float: ...

    @property
    @abstractmethod
    def label(self) -> str: ...

    def summary(self) -> str:  # Template Method: fixed flow, pluggable gaps
        return f"{self.label}: area={self.area():.2f}, perimeter={self.perimeter():.2f}"

class Circle(Shape):
    def __init__(self, r: float) -> None: self.r = r
    @property
    def label(self) -> str: return f"Circle(r={self.r})"
    def area(self) -> float: return math.pi * self.r * self.r
    def perimeter(self) -> float: return 2 * math.pi * self.r

class Rectangle(Shape):
    def __init__(self, w: float, h: float) -> None: self.w, self.h = w, h
    @property
    def label(self) -> str: return f"Rect({self.w}x{self.h})"
    def area(self) -> float: return self.w * self.h
    def perimeter(self) -> float: return 2 * (self.w + self.h)

if __name__ == "__main__":
    r = float(input("Circle radius (default 3): ").strip() or "3")
    for s in [Circle(r), Rectangle(4, 5)]:
        print(s.summary())
    # Shape() -> TypeError: Can't instantiate abstract class Shape`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python abc — Abstract Base Classes', url: 'https://docs.python.org/3/library/abc.html' },
        ],
      }
    ),

    makeOopLesson(
      'py-oop-movie-project',
      5,
      'Mini-Project: 4-File Movie Reservation System',
      'Movie Reservation Project',
      'A clean multi-file object-oriented design separating Customer, Booking ID generation, MovieReservation logic, and the interactive command-line driver.',
      {
        sectionLabel: 'OOP in Python',
        notebookPath: '01_PythonTutorial/03_AdvancePython/23_Oops_part3.ipynb',
        difficulty: 'Intermediate',
        readTime: '6 min read',
        leadParagraphs: [
          'Flip through all four file tabs below to build a complete multi-file Movie Reservation System — practicing Separation of Concerns where business logic lives inside classes and main.py handles only menus and user input.',
        ],
        diagram: {
          caption: 'Multi-file package architecture — each file owns one clear responsibility.',
          steps: [
            { id: 'c', label: 'customer.py', sublabel: 'entity model', detail: 'Represents a single customer booking a seat.', tone: 'stone' },
            { id: 'b', label: 'booking.py', sublabel: '@classmethod counter', detail: 'Generates sequential IDs BK1001, BK1002, ...', tone: 'sky' },
            { id: 'm', label: 'movie.py', sublabel: 'encapsulation core', detail: 'Owns seat inventory, booking & cancellation rules.', tone: 'amber' },
            { id: 'd', label: 'main.py', sublabel: 'driver CLI', detail: 'Runs menu loop & passes user input to MovieReservation.', tone: 'sage' },
          ],
        },
        codeExamples: [
          {
            filename: 'customer.py',
            label: 'customer.py',
            snippet: `class Customer:
    """Represents a customer booking a movie seat."""

    def __init__(self, customer_name: str) -> None:
        self.customer_name = customer_name

    def __str__(self) -> str:
        return self.customer_name`,
          },
          {
            filename: 'booking.py',
            label: 'booking.py',
            snippet: `class Booking:
    """Generates unique sequential booking IDs shared across instances."""

    booking_counter = 1001

    @classmethod
    def generate_booking_id(cls) -> str:
        booking_id = f"BK{cls.booking_counter}"
        cls.booking_counter += 1
        return booking_id

if __name__ == "__main__":
    print(Booking.generate_booking_id())  # BK1001
    print(Booking.generate_booking_id())  # BK1002`,
          },
          {
            filename: 'movie.py',
            label: 'movie.py',
            snippet: `from booking import Booking
from customer import Customer

class MovieReservation:
    """Encapsulates seat state, booking validation, and cancellation."""

    def __init__(self, movie_name: str, total_seats: int) -> None:
        self.movie_name = movie_name
        self.total_seats = total_seats
        self.booked_seats: dict[str, dict] = {}  # booking_id -> {customer, seat}

    def show_available_seats(self) -> list[int]:
        taken = {info["seat"] for info in self.booked_seats.values()}
        available = [s for s in range(1, self.total_seats + 1) if s not in taken]
        print(f"Available seats for '{self.movie_name}': {available}")
        return available

    def book_ticket(self, name: str, seat: int) -> str | None:
        if seat < 1 or seat > self.total_seats:
            print(f"Invalid seat {seat}. Choose 1..{self.total_seats}.")
            return None
        if any(info["seat"] == seat for info in self.booked_seats.values()):
            print(f"Seat {seat} is already booked!")
            return None
        booking_id = Booking.generate_booking_id()
        self.booked_seats[booking_id] = {"customer": Customer(name), "seat": seat}
        print(f"Booked! ID={booking_id} | {name} -> Seat {seat}")
        return booking_id

    def cancel_ticket(self, booking_id: str) -> bool:
        removed = self.booked_seats.pop(booking_id, None)
        if not removed:
            print(f"Booking ID '{booking_id}' not found.")
            return False
        print(f"Cancelled {booking_id} (freed seat {removed['seat']}).")
        return True

    def show_bookings(self) -> None:
        if not self.booked_seats:
            print("No active bookings.")
            return
        for bid, info in self.booked_seats.items():
            print(f"  {bid}: {info['customer']} -> Seat {info['seat']}")`,
          },
          {
            filename: 'main.py',
            label: 'main.py (Full Driver CLI)',
            snippet: `from movie import MovieReservation

def run_cli() -> None:
    movie = MovieReservation("Avengers Endgame", 10)
    while True:
        print("\\n=== MOVIE RESERVATION ===")
        print("1. Show Available  2. Book  3. Cancel  4. Show Bookings  5. Exit")
        choice = input("Choice: ").strip()
        if choice == "1":
            movie.show_available_seats()
        elif choice == "2":
            name = input("Customer name: ").strip()
            seat = int(input("Seat (1-10): ").strip())
            movie.book_ticket(name, seat)
        elif choice == "3":
            bid = input("Booking ID (e.g. BK1001): ").strip()
            movie.cancel_ticket(bid)
        elif choice == "4":
            movie.show_bookings()
        elif choice == "5":
            print("Goodbye!")
            break
        else:
            print("Invalid option.")

if __name__ == "__main__":
    run_cli()`,
            note: 'Place customer.py, booking.py, movie.py, and main.py in the same folder and run: python main.py',
          },
        ],
      }
    ),
  ],
};
