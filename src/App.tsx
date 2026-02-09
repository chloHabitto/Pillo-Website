// Minimal App for testing: if this loads, the hang is in the full app.
// To bisect: restore from App.original.tsx, then remove providers/routes one by one.
export default function App() {
  return <h1>Pillo works!</h1>;
}
