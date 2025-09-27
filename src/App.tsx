import { useApiQuery } from "./hooks/useApi";

function App() {
  const { data, isLoading, error } = useApiQuery(["student"], `student`);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-red-200">Tailwind Works!</h1>
      <ul>
        {data?.map((i: any) => (
          <li key={i.id}>{i.first_name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
