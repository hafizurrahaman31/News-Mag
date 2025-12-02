const Navbar = ({ setCategory }) => {
  // helper to prevent default and change category
  const goto = (e, cat) => {
    e.preventDefault();
    setCategory(cat);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <span className="badge bg-light text-dark fs-4">News Mag</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => goto(e, "technology")}>Technology</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => goto(e, "business")}>Business</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => goto(e, "health")}>Health</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => goto(e, "sports")}>Sports</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => goto(e, "entertainment")}>Entertainment</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
