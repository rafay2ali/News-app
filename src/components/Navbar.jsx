
const Navbar = ({setCategory}) => {

    return (
       <div>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
      <a className="navbar-brand" href="#">News Matrix</a>

      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <div className="nav-link active"  style={{ cursor: "pointer" }}  onClick={() => setCategory("Health")}>Health</div>
        </li>
        <li className="nav-item">
          <div className="nav-link active" style={{ cursor: "pointer" }}  onClick={() => setCategory("Sports")}>Sports</div>
        </li>
         <li className="nav-item">
          <div className="nav-link active" style={{ cursor: "pointer" }}  onClick={() => setCategory("Technology")}>tech</div>
        </li>
         <li className="nav-item">
          <div className="nav-link active" style={{ cursor: "pointer" }}  onClick={() => setCategory("business")}>business</div>
        </li>
      </ul>


      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
</div>
    )
}
export default Navbar;