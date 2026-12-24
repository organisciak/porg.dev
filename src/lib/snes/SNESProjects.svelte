<script lang="ts">
  import { base } from "$app/paths";
  import { projects, monthYear } from "$lib/projects";

  const newest = projects.slice(0, 3);

  // The front page's menu listens for Enter on the whole window. Without this, pressing Enter on a
  // focused link here would open the selected menu item instead.
  const keepEnter = (e: KeyboardEvent) => {
    if (e.key === "Enter") e.stopPropagation();
  };
</script>

<section class="projects-section" aria-labelledby="newest-projects">
  <h2 id="newest-projects" class="section-title">PROJECTS</h2>
  <ul class="projects-row">
    {#each newest as project (project.slug)}
      <li>
        <a href="{base}/projects#{project.slug}" class="project" on:keydown={keepEnter}>
          <img src="{base}{project.image}" alt="" width="960" height="640" loading="lazy" />
          <span class="project-title">{project.title}</span>
          <span class="project-date">{monthYear(project.date)}</span>
        </a>
      </li>
    {/each}
  </ul>
  <a href="{base}/projects" class="all-link" on:keydown={keepEnter}>ALL PROJECTS →</a>
</section>

<style>
  .projects-section {
    max-width: 500px;
    width: 100%;
    padding: 1rem;
    border: 2px solid #333;
    background: rgba(0, 0, 0, 0.3);
    font-family: "Press Start 2P", monospace;
    text-align: center;
  }

  .section-title {
    font-size: 0.6rem;
    color: #ffcc00;
    margin-bottom: 1rem;
    text-shadow: 0 0 10px rgba(255, 204, 0, 0.5);
  }

  .projects-row {
    list-style: none;
    margin: 0 0 1rem;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .project {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    line-height: 1.5;
    text-decoration: none;
  }

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border: 2px solid #444;
  }

  .project:hover img,
  .project:focus-visible img {
    border-color: #ffcc00;
  }

  .project-title {
    font-size: 0.5rem;
    color: #fff;
  }

  .project-date {
    font-size: 0.45rem;
    color: #aaa;
  }

  .all-link {
    font-size: 0.5rem;
    color: #88ccff;
    text-decoration: none;
  }

  .project:hover .project-title,
  .all-link:hover {
    color: #ffcc00;
  }

  :global(html:not(.dark)) .projects-section {
    border-color: #e6dfd5;
    background: #fffdf8;
  }

  :global(html:not(.dark)) .section-title {
    color: #7c3aed;
    text-shadow: none;
  }

  :global(html:not(.dark)) .projects-section img {
    border-color: #e6dfd5;
  }

  :global(html:not(.dark)) .project:hover img,
  :global(html:not(.dark)) .project:focus-visible img {
    border-color: #7c3aed;
  }

  :global(html:not(.dark)) .project-title {
    color: #15152b;
  }

  :global(html:not(.dark)) .project-date {
    color: #5b5b70;
  }

  :global(html:not(.dark)) .all-link,
  :global(html:not(.dark)) .project:hover .project-title {
    color: #7c3aed;
  }

  :global(html:not(.dark)) .all-link:hover {
    color: #5b21b6;
  }
</style>
