const BASE_URL = "https://jsonplaceholder.typicode.com"

export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`)
  return res.json()
}

export const getPost = async (id) => {
  const res = await fetch(`${BASE_URL}/posts/${id}`)
  return res.json()
}

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`)
  return res.json()
}