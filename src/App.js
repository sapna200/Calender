import { Calendar } from "./components/Calender";

function App() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Calendar Component Library</h2>
      <div className="d-flex flex-column gap-5">
        <section>
          <p className="text-center text-muted">Date: 03/10/2022</p>
          <Calendar date={new Date(2022, 9, 3)} />
        </section>

        <section>
          <p className="text-center text-muted">Date: 23/03/2020</p>
          <Calendar date={new Date(2020, 2, 23)} />
        </section>
      </div>
    </div>
  );
}

export default App;
