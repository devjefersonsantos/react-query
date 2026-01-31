import axios from 'axios'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

function TaskList() {
  const queryClient = useQueryClient()

  async function fetchTasks() {
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/todos'
    )
    return response.data
  }

  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks
  })

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/todos/${id}`
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks'])
    }
  })

  if (isLoading) {
    return <p>Carregando...</p>
  }

  if (isError) {
    return <p>Erro: {error.message}</p>
  }

  return (
    <ul>
      {data.slice(0, 27).map((task) => (
        <li key={task.id}>
          {task.title}

          <button onClick={() => deleteMutation.mutate(task.id)}>
            Deletar
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
