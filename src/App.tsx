import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query"

// Create a client
const queryClient = new QueryClient()
// URL
const API_URL = "https://jsonplaceholder.typicode.com/users"

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <JsonPlaceholder />
    </QueryClientProvider>
  )
}

function JsonPlaceholder() {
  // Queries
  const query = useQuery({ queryKey: ['users'], queryFn: getUsers })

  async function getUsers() {
    const response = await fetch(API_URL)
    const data = await response.json()
    return data
  }

  return (
    <div>
      <h1>JsonPlaceholder</h1>
      {query.isLoading && <p>読み込み中...</p>}
      {query.isSuccess && <p>読み込み完了</p>}
      {query.isError && <p>エラーが発生しました</p>}
      {/* map */}
      {query.data && query.data.map((user: User) => <p key={user.id}>{user.name}</p>)}
    </div>
  )
}

export default App
