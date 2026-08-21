import { useEffect, useState } from "react";
import Navb from "./HomeNav";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";

export default function Content() {
  const [items, setItems] = useState([]);
  useEffect(() => { fetch(`${API_URL}/content`).then((response) => response.json()).then(setItems).catch(() => setItems([])); }, []);
  return <><Navb /><main className="container py-5"><header className="mb-4"><p className="text-uppercase text-primary fw-bold mb-1">Learn and grow</p><h1>Courses and videos</h1><p className="text-secondary">Practical content from the JobsBase community.</p></header><div className="row g-4">{items.map((item) => <article className="col-md-6 col-lg-4" key={item._id}><div className="card h-100 p-4"><span className="badge text-bg-warning align-self-start mb-3">{item.category}</span>{item.mimeType?.startsWith("video/") && item.fileData && <video className="w-100 rounded mb-3" controls src={item.fileData} />}{item.mimeType === "application/pdf" && item.fileData && <a className="btn btn-outline-primary mb-3" href={item.fileData} target="_blank" rel="noreferrer">Open document</a>}<h2 className="h5">{item.title}</h2><p className="text-secondary">{item.description}</p><small className="text-muted">{item.tags?.join(" · ")}</small></div></article>)}</div></main></>;
}