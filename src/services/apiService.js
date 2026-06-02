const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) throw new Error(`API error ${res.status}: ${res.statusText}`)
  return res.json()
}

export const apiService = {
  getProjects: () => request('/posts?_limit=6'),

  getProject: (id) => request(`/posts/${id}`),

  sendContact: (data) =>
    request('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
}
