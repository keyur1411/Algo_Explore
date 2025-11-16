import "./App.css";

function App() {
  return (
    <>
      <div className="grow">
        <div className="container">
          <h1 className="header">ALGOXPLORE</h1>

          {/* Card 1 */}
          <div className="card">
            <img
              src={require("./assets/sudoku_solver.jpg")}
              className="img-responsive"
              alt="sudoku"
            />

            <h3 className="card-title">Sudoku Solver</h3>

            <p className="content">
              A sudoku solver which lets the user make their own sudoku and also
              solves the sudoku using the backtracking algorithm.
            </p>

            <a
              className="button"
              href="https://keyur1411.github.io/Sudoku-Solver/"
            >
              Solve Puzzle
            </a>
          </div>

          {/* Card 2 */}
          <div className="card">
            <img
              src={require("./assets/sorting.38780fe7a3d79244394d.jpg")}
              className="img-responsive"
              alt="sorting"
            />

            <h3 className="card-title">Sorting Visualizer</h3>

            <p className="content">
              A Sorting visualizer to visualize and understand multiple sorting
              algorithms and their time complexities.
            </p>

            <a
              className="button"
              href="https://keyur1411.github.io/Sorting_Visualizer/"
            >
              Visualize
            </a>
          </div>

          {/* Card 3 */}
          <div className="card">
            <img
              src={require("./assets/credit_card.png")}
              className="img-responsive"
              alt="credit-card"
            />

            <h3 className="card-title">Credit Card Validator</h3>

            <p className="content">
              A simple real-time credit card validator built using pure
              JavaScript that verifies card number, expiry, and CVV.
            </p>

            <a
              className="button"
              href="https://keyur1411.github.io/Credit_Card_Checker/"
            >
              Validate Credit Card
            </a>
          </div>

          {/* Card 4 */}
          <div className="card">
            <img
              src={require("./assets/tictactoe.png")}
              className="img-responsive"
              alt="tictactoe"
            />

            <h3 className="card-title">Tic Tac Toe</h3>

            <p className="content">
              A user-friendly Tic Tac Toe game that uses the minimax algorithm
              to make the AI unbeatable.
            </p>

            <a
              className="button"
              href="https://keyur1411.github.io/Tic_Tac_Toe/"
            >
              Let's Play
            </a>
          </div>

          {/* Card 5 */}
          <div className="card">
            <img
              src={require("./assets/snack_mania.jpeg")}
              className="img-responsive"
              alt="snake"
            />

            <h3 className="card-title">Snack Mania</h3>

            <p className="content">
              A fun Snake game that lets the user play using arrow keys.
            </p>

            <a
              className="button"
              href="https://keyur1411.github.io/SnakeGame/"
            >
              Let's Play
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
