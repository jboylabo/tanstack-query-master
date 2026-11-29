import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import JsonPlaceholder from "./components/JsonPlaceholder"

// Create a client
const queryClient = new QueryClient()

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <JsonPlaceholder />
    </QueryClientProvider>
  )
}

export default App
