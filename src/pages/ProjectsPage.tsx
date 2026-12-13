import { useMemo, useState } from "react";
import { projects, videos, wallMasterGallery } from "../data";
import { CallToAction, PageHero, SectionHeading } from "../components/UI";

export default function ProjectsPage() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const [category, setCategory] = useState("All");
  const filteredProjects = category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="A closer look at the finish."
        text="Interior, exterior and woodwork details from painting and finishing projects, shown as captured on site."
        image="/images/paint 6.jpeg"
        imageAlt="Living space with finished walls and ceiling details"
      />
      <section className="section section-tinted" id="wall-master">
        <div className="container">
          <SectionHeading
            eyebrow="Featured project gallery"
            title={wallMasterGallery.title}
            text={wallMasterGallery.description}
          />
          <div className="wall-master-grid">
            {wallMasterGallery.photos.map((photo) => (
              <article className="project-card" key={photo.id}>
                <div className="project-card-image">
                  <img src={photo.image} alt={photo.alt} loading="lazy" />
                  <span className="project-category">{wallMasterGallery.title}</span>
                </div>
                <div className="project-card-body"><h3>{photo.title}</h3></div>
              </article>
            ))}
            {wallMasterGallery.videos.map((video) => (
              <article className="video-card" key={video.id}>
                <video controls playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="video-card-body"><h3>{video.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="project-filters" aria-label="Filter projects">
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-image"><img src={project.image} alt={project.title} loading="lazy" /><span className="project-category">{project.category}</span></div>
                <div className="project-card-body"><div><h3>{project.title}</h3><p>{project.description}</p></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted video-section" id="videos">
        <div className="container">
          <SectionHeading
            eyebrow="Project videos"
            title="See the work in motion."
            text="Watch on-site painting and finishing footage from our projects."
          />
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.id}>
                <video controls playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="video-card-body">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction title="Have a space in mind?" />
    </>
  );
}
