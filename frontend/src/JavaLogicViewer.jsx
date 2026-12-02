import { useState } from "react";
import {
  Car,
  Coffee,
  BookOpen,
  GraduationCap,
  Code2,
  Play,
  CheckCircle2,
  Lightbulb,
  Terminal,
  GitBranch,
} from "lucide-react";
import "./JavaLogicViewer.css";

const examples = [
  {
    id: "parking",
    title: "Smart Parking",
    subtitle: "Vehicle slot allocation",
    icon: Car,
    concept: "Classes, Objects, Methods, If-Else",
    description:
      "When a vehicle enters campus, the parking system checks for an available slot and assigns it.",
    input: "Vehicle number: KA01AB1234",
    output: "Vehicle KA01AB1234 assigned to slot A1.",
    steps: [
      "Create a ParkingLot object.",
      "Receive the vehicle number.",
      "Check whether a parking slot is available.",
      "Find the first available slot.",
      "Assign the vehicle to that slot.",
      "Display the parking confirmation.",
    ],
    code: `class ParkingLot {
    String[] slots = {
        "A1", "A2", "A3"
    };

    boolean[] occupied = {
        false, false, false
    };

    void parkVehicle(String vehicleNumber) {

        for (int i = 0; i < slots.length; i++) {

            if (!occupied[i]) {

                occupied[i] = true;

                System.out.println(
                    "Vehicle " + vehicleNumber
                    + " assigned to slot "
                    + slots[i]
                );

                return;
            }
        }

        System.out.println("Parking is full.");
    }
}

public class Main {
    public static void main(String[] args) {

        ParkingLot parking = new ParkingLot();

        parking.parkVehicle("KA01AB1234");
    }
}`,
  },
  {
    id: "canteen",
    title: "Smart Canteen",
    subtitle: "Food bill calculation",
    icon: Coffee,
    concept: "Variables, Methods, Arithmetic Operations",
    description:
      "The canteen calculates the food subtotal, adds 5% tax and displays the final bill.",
    input: "Food price: ₹100 | Quantity: 2",
    output: "Subtotal: ₹200.00 | Tax: ₹10.00 | Total: ₹210.00",
    steps: [
      "Receive the food price and quantity.",
      "Multiply price by quantity.",
      "Calculate 5% tax on the subtotal.",
      "Add tax to the subtotal.",
      "Display the final bill.",
    ],
    code: `class Canteen {

    double calculateTotal(
        double price,
        int quantity
    ) {

        double subtotal = price * quantity;

        double tax = subtotal * 0.05;

        double total = subtotal + tax;

        System.out.println(
            "Subtotal: " + subtotal
        );

        System.out.println(
            "Tax: " + tax
        );

        System.out.println(
            "Total: " + total
        );

        return total;
    }
}

public class Main {
    public static void main(String[] args) {

        Canteen canteen = new Canteen();

        canteen.calculateTotal(100, 2);
    }
}`,
  },
  {
    id: "library",
    title: "Digital Library",
    subtitle: "Book borrowing system",
    icon: BookOpen,
    concept: "Encapsulation, Objects, Conditions",
    description:
      "The library checks whether a book is available before allowing a student to borrow it.",
    input: "Book: Java Programming | Available: Yes",
    output: "Java Programming has been borrowed successfully.",
    steps: [
      "Create a Book object.",
      "Set the book's availability to true.",
      "Call the borrowBook() method.",
      "Check whether the book is available.",
      "Change availability to false.",
      "Display the borrowing confirmation.",
    ],
    code: `class Book {

    private String title;
    private boolean available;

    Book(String title) {
        this.title = title;
        this.available = true;
    }

    void borrowBook() {

        if (available) {

            available = false;

            System.out.println(
                title + " has been borrowed successfully."
            );

        } else {

            System.out.println(
                "Book is not available."
            );
        }
    }
}

public class Main {
    public static void main(String[] args) {

        Book book = new Book("Java Programming");

        book.borrowBook();
    }
}`,
  },
  {
    id: "classroom",
    title: "Smart Classroom",
    subtitle: "Attendance calculation",
    icon: GraduationCap,
    concept: "Arrays, Loops, Methods, Arithmetic",
    description:
      "The classroom system counts present students and calculates the attendance percentage.",
    input: "Present: 8 | Total students: 10",
    output: "Attendance percentage: 80.0%",
    steps: [
      "Store student attendance in an array.",
      "Initialize the present-student counter to zero.",
      "Loop through every student's attendance.",
      "Increase the counter when a student is present.",
      "Divide present students by total students.",
      "Multiply the result by 100.",
      "Display the attendance percentage.",
    ],
    code: `class Attendance {

    void calculateAttendance(boolean[] students) {

        int present = 0;

        for (int i = 0; i < students.length; i++) {

            if (students[i]) {
                present++;
            }
        }

        double percentage =
            (double) present / students.length * 100;

        System.out.println(
            "Attendance percentage: " + percentage + "%"
        );
    }
}

public class Main {
    public static void main(String[] args) {

        Attendance attendance = new Attendance();

        boolean[] students = {
            true, true, true, true, true,
            true, true, true, false, false
        };

        attendance.calculateAttendance(students);
    }
}`,
  },
];

export default function JavaLogicViewer() {
  const [selectedId, setSelectedId] = useState("parking");
  const [stepIndex, setStepIndex] = useState(0);

  const selected = examples.find((item) => item.id === selectedId);
  const Icon = selected.icon;

  function selectExample(id) {
    setSelectedId(id);
    setStepIndex(0);
  }

  function nextStep() {
    setStepIndex((current) => Math.min(current + 1, selected.steps.length - 1));
  }

  function previousStep() {
    setStepIndex((current) => Math.max(current - 1, 0));
  }

  function resetSteps() {
    setStepIndex(0);
  }

  return (
    <div className="java-viewer">
      <section className="java-hero">
        <div>
          <span className="java-eyebrow">LEARN JAVA THROUGH CAMPUSVERSE</span>
          <h1>
            Java Logic Viewer <Code2 size={28} />
          </h1>
          <p>
            Discover the Java programming concepts behind your smart campus
            systems.
          </p>
        </div>
        <div className="java-hero-icon">
          <Code2 size={54} />
        </div>
      </section>

      <section className="java-concept-banner">
        <Lightbulb size={22} />
        <div>
          <strong>Java Behind the Action</strong>
          <p>
            Explore the source code, understand the execution flow and learn how
            Java concepts work in real campus examples.
          </p>
        </div>
      </section>

      <section className="java-example-section">
        <div className="java-section-heading">
          <div>
            <h2>Select a Campus System</h2>
            <p>Choose an example to explore its Java logic.</p>
          </div>
          <span>{examples.length} Examples</span>
        </div>

        <div className="java-example-grid">
          {examples.map((example) => {
            const ExampleIcon = example.icon;

            return (
              <button
                key={example.id}
                className={`java-example-card ${
                  selectedId === example.id ? "java-example-active" : ""
                }`}
                onClick={() => selectExample(example.id)}
              >
                <div className="java-example-icon">
                  <ExampleIcon size={25} />
                </div>
                <h3>{example.title}</h3>
                <p>{example.subtitle}</p>
                <span>
                  Explore Logic <Code2 size={14} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="java-workspace">
        <div className="java-workspace-heading">
          <div className="java-selected-icon">
            <Icon size={25} />
          </div>
          <div>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
          </div>
        </div>

        <div className="java-concept-tags">
          <span>
            <GitBranch size={14} /> Java Concepts
          </span>
          <strong>{selected.concept}</strong>
        </div>

        <div className="java-code-panel">
          <div className="java-panel-heading">
            <div>
              <span className="java-status-dot"></span>
              Java Source Code
            </div>
            <span>Java</span>
          </div>

          <pre className="java-code">
            <code>{selected.code}</code>
          </pre>
        </div>

        <div className="java-execution-panel">
          <div className="java-panel-title">
            <div>
              <Terminal size={20} />
              <h3>Execution Flow</h3>
            </div>
            <span>
              Step {stepIndex + 1} of {selected.steps.length}
            </span>
          </div>

          <div className="java-progress-track">
            <div
              className="java-progress-fill"
              style={{
                width: `${((stepIndex + 1) / selected.steps.length) * 100}%`,
              }}
            />
          </div>

          <div className="java-step-content">
            <span className="java-step-number">STEP {stepIndex + 1}</span>
            <h3>{selected.steps[stepIndex]}</h3>
            <p>
              Follow this operation to understand how the Java program processes
              the campus activity.
            </p>
          </div>

          <div className="java-step-controls">
            <button onClick={previousStep} disabled={stepIndex === 0}>
              Previous
            </button>

            <button onClick={resetSteps}>Reset</button>

            <button
              onClick={nextStep}
              disabled={stepIndex === selected.steps.length - 1}
            >
              Next Step <Play size={14} />
            </button>
          </div>
        </div>

        <div className="java-input-output">
          <div className="java-io-card">
            <h3>
              <Terminal size={18} /> Example Input
            </h3>
            <p>{selected.input}</p>
          </div>

          <div className="java-io-card java-output-card">
            <h3>
              <CheckCircle2 size={18} /> Expected Output
            </h3>
            <p>{selected.output}</p>
          </div>
        </div>

        <div className="java-learning-note">
          <Lightbulb size={20} />
          <div>
            <strong>What should you learn?</strong>
            <p>
              Read the Java source code, identify the class and methods, then
              follow the execution steps. Try changing the example values and
              predicting the result.
            </p>
          </div>
        </div>

        <p className="java-demo-note">
          Learning preview: the execution steps and expected output are
          illustrative. This page does not execute Java code yet.
        </p>
      </section>
    </div>
  );
}
