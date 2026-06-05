import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiChevronsLeft } from "react-icons/fi";

const apiUrl = import.meta.env.VITE_API_URL;

export default function ProjectPage() {
  const { id } = useParams();

  const [project, setProject] = useState(null);

  useEffect(() => {
    axios
      .get(`${apiUrl}/projects/${id}`)
      .then((res) => setProject(res.data.data))
      .catch((e) => alert("ERRORE: " + e.message))
      .finally(() => console.log("Chiamata finita"));
  }, [id]);

  if (!project) return <h2>Loading...</h2>;

  return (
    <div className="p-3">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h1 className="h3 mb-0">Project Details</h1>

          <Link to="/" className="btn btn-outline-dark">
            <FiChevronsLeft className="fs-3" />
            Back to List
          </Link>
        </div>

        <div className="card-body">
          <h3>{project.name}</h3>

          <p>
            <strong>Customer:</strong> {project.customer}
          </p>

          <p>
            <strong>Type:</strong> {project.type ? project.type.name : "---"}
          </p>

          <p>
            <strong>Description:</strong> {project.description}
          </p>

          <p>
            <strong>Start Date:</strong> {project.start_date}
          </p>

          <p>
            <strong>End Date:</strong> {project.end_date ?? "In progress"}
          </p>

          <div>
            <div className="mt-2">
              {project.technologies.length > 0 ? (
                <>
                  <strong className="me-2">Technologies:</strong>
                  {project.technologies.map((technology) => (
                    <span
                      key={technology.id}
                      className="badge me-2"
                      style={{ backgroundColor: technology.color }}
                    >
                      {technology.name}
                    </span>
                  ))}
                </>
              ) : (
                <span></span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
