import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="panel details-panel">
        <p className="eyebrow">Profile</p>
        <h1>My Details</h1>

        <table className="details-table">
          <tbody>
            <tr>
              <th>Name</th>
              <td>Mohammed Anas</td>
            </tr>
            <tr>
              <th>Reg No</th>
              <td>23ai039</td>
            </tr>
            <tr>
              <th>Fav Color</th>
              <td className="green-text">Green</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
