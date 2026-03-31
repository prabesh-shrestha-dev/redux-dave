import PostsList from './features/posts/PostList'
import AddPostForm from './features/posts/AddPostFrom'
import './App.css'

function App() {

  return (
    <main className='App'>
      <AddPostForm />
      <PostsList />
    </main>
  )
}

export default App
