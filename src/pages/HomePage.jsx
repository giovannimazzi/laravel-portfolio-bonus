import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL; //creazione oggetto URL

const indexApiUrl = apiUrl + "/projects";

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    //chiamata api all'apertura della pagina
    setIsLoading(true);
    axios
      .get(indexApiUrl)
      .then((res) => setProjects(res.data.data))
      .catch((e) => alert("ERRORE: " + e.message))
      .finally(() => {
        console.log(`Chiamata finita`);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="px-3">
      <h1>Projects List</h1>

      {isLoading && (
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      )}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4">
        {projects.map((project) => (
          <div className="col mb-4" key={project.id}>
            <div
              className="card h-100 text-center"
              style={{ maxWidth: "25rem" }}
            >
              <h5 className="card-header bg-primary">{project.name}</h5>

              <div className="card-body">
                <Link
                  to={`/projects/${project.id}`}
                  className="btn btn-warning"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
