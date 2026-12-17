import ShoppingList from './components/ShoppingList.jsx'
import ProductList from './components/ProductList.jsx'
import MenuCategories from './components/MenuCategories.jsx'
import BookList from './components/BookList.jsx'
import AnimalFilter from './components/AnimalFilter.jsx'
import StudentGroups from './components/StudentGroups.jsx'
import MessageList from './components/MessageList.jsx'
import './App.css'

const exercises = [
  { title: "Shopping List", Component: ShoppingList },
  { title: "Product List", Component: ProductList },
  { title: "Menu Categories", Component: MenuCategories },
  { title: "Book List", Component: BookList },
  { title: "Animal Filter", Component: AnimalFilter },
  { title: "Student Groups", Component: StudentGroups },
  { title: "Message List", Component: MessageList },
]

function App() {
  return (
    <main className="container">
      <h1>Working with React</h1>
      {exercises.map(({ title, Component }, index) => (
        <section key={title} className="card">
          <h2>Exercise {index + 1}: {title}</h2>
          <Component />
        </section>
      ))}
    </main>
  )
}

export default App
