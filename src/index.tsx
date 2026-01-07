import ReactDOM from 'react-dom/client'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 0,
    },
  },
})

const useQueryThatFails = () => {
  return useQuery({
    queryKey: ['my-key'],
    queryFn: async () => {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 1000))
      throw new Error('woops')
    },
  })
}

const ChildComponent = () => {
  useQueryThatFails()
  console.log('this will call again and again every second which means isPending goes from true -> false -> true')

  return null
}

const ParentComponent = () => {
  const queryThatFails = useQueryThatFails()

  if (queryThatFails.isPending) {
    return null
  }

  return <ChildComponent />
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools />
      <ParentComponent />
    </QueryClientProvider>
  )
}



const rootElement = document.getElementById('root') as HTMLElement
ReactDOM.createRoot(rootElement).render(<App />)
