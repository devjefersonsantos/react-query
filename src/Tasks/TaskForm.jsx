import { useState } from 'react'
import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'

function TaskForm() {
  const [title, setTitle] = useState('')
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: async (newTask) => {
      await axios.post(
        'https://jsonplaceholder.typicode.com/todos',
        newTask
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks'])
      setTitle('')
    }
  })

  function handleSubmit(event) {
    event.preventDefault()

    createMutation.mutate({
      title: title,
      completed: false
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nova tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">
        Adicionar
      </button>
    </form>
  )
}

export default TaskForm
