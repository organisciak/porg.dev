<script lang="ts">
  import { base } from "$app/paths";
  import { monthYear, type Project } from "$lib/projects";

  export let data;

  const title = "Projects | porg.dev";
  const description = "Things Peter Organisciak has built: lights, games and tools";

  const linksFor = (project: Project) =>
    [
      { label: "Try it", url: project.try },
      { label: "Code", url: project.code },
      { label: "Write-up", url: project.writeup },
    ]
      .filter((link): link is { label: string; url: string } => Boolean(link.url))
      .map((link) => ({
        ...link,
        external: !link.url.startsWith("/"),
        href: link.url.startsWith("/") ? `${base}${link.url}` : link.url,
      }));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={data.canonicalUrl} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={data.canonicalUrl} />
  <meta property="og:image" content={data.ogImage} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="projects-page">
  <div class="content">
    <header class="projects-header">
      <h1>Projects</h1>
      <p class="subtitle">
        Things I've built. Smaller web toys are at <a href="https://etc.porg.dev">etc.porg.dev</a>.
      </p>
    </header>

    <div class="projects-list">
      {#each data.projects as project, i (project.slug)}
        <article class="project-card" id={project.slug}>
          <img
            src="{base}{project.image}"
            alt={project.imageAlt}
            width="960"
            height="640"
            loading={i < 2 ? "eager" : "lazy"}
          />
          <div class="card-content">
            <h2>{project.title}</h2>
            <time datetime={project.date}>{monthYear(project.date)}</time>
            <p class="description">{project.description}</p>
            <ul class="links">
              {#each linksFor(project) as link}
                <li>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener" : undefined}
                    aria-label="{link.label}: {project.title}">{link.label}</a
                  >
                </li>
              {/each}
            </ul>
          </div>
        </article>
      {/each}
    </div>
  </div>
</div>

<style>
  .projects-page {
    --ink: #15152b;
    --muted-ink: #5b5b70;
    --card: linear-gradient(135deg, #ffffff 0%, #fbf7f2 100%);
    --card-border: #e6dfd5;
    --card-shadow: rgba(21, 21, 43, 0.12);
    --link: #7c3aed;
    --link-hover: #5b21b6;
    --date-ink: #5b5b70;
    --date-bg: rgba(255, 159, 28, 0.14);
    min-height: 100vh;
    color: var(--ink);
    background:
      radial-gradient(circle at 12% 12%, rgba(255, 159, 28, 0.12), transparent 45%),
      radial-gradient(circle at 88% 8%, rgba(124, 58, 237, 0.12), transparent 45%),
      linear-gradient(180deg, #fbf7f1 0%, #f1f1f7 100%);
  }

  :global(html.dark) .projects-page {
    --ink: #ffffff;
    --muted-ink: #c3c3d6;
    --card: rgba(0, 0, 0, 0.3);
    --card-border: #3a3a6a;
    --card-shadow: rgba(0, 0, 0, 0.35);
    --link: #88ccff;
    --link-hover: #ffcc00;
    --date-ink: #ffcc00;
    --date-bg: rgba(255, 204, 0, 0.12);
    background: linear-gradient(180deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a1a 100%);
  }

  .content {
    max-width: 948px;
    margin: 0 auto;
    padding: 3rem 1.5rem 4rem;
    font-family: "Space Grotesk", system-ui, sans-serif;
  }

  .projects-header {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  h1 {
    font-family: "Fraunces", serif;
    font-size: 2.6rem;
    color: var(--ink);
    margin: 0 0 0.65rem;
    letter-spacing: -0.02em;
    text-shadow: 0 2px 0 rgba(255, 159, 28, 0.3);
    display: inline-block;
  }

  h1::after {
    content: "";
    display: block;
    height: 6px;
    margin-top: 0.6rem;
    background: linear-gradient(90deg, #ff9f1c, #ffd27a 40%, transparent 80%);
    border-radius: 999px;
  }

  .subtitle {
    color: var(--muted-ink);
    margin: 0;
  }

  a {
    color: var(--link);
  }

  a:hover {
    color: var(--link-hover);
  }

  .projects-list {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .project-card {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: var(--card);
    border: 2px solid var(--card-border);
    border-radius: 12px;
    box-shadow: 6px 6px 0 var(--card-shadow);
    overflow: hidden;
    scroll-margin-top: 1rem;
  }

  .project-card:target {
    border-color: var(--link);
  }

  img {
    width: 100%;
    height: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    display: block;
  }

  .card-content {
    padding: 1.5rem 1.75rem;
    align-self: center;
  }

  h2 {
    font-family: "Fraunces", serif;
    font-size: 1.55rem;
    font-weight: 600;
    color: var(--ink);
    margin: 0 0 0.5rem;
  }

  time {
    font-family: "Press Start 2P", monospace;
    font-size: 0.58rem;
    color: var(--date-ink);
    letter-spacing: 0.05em;
    display: inline-block;
    padding: 0.25rem 0.4rem;
    border-radius: 999px;
    background: var(--date-bg);
  }

  .description {
    margin: 0.85rem 0 0;
    color: var(--muted-ink);
    font-size: 0.98rem;
    line-height: 1.6;
  }

  .links {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.25rem;
    margin: 0.75rem 0 0;
    padding: 0;
  }

  .links a {
    display: inline-block;
    padding: 0.35rem 0;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
  }

  @media (max-width: 640px) {
    .content {
      padding: 2rem 1rem 3rem;
    }

    h1 {
      font-size: 2rem;
    }

    .project-card {
      grid-template-columns: minmax(0, 1fr);
    }

    .card-content {
      padding: 1.2rem 1.3rem;
    }

    h2 {
      font-size: 1.35rem;
    }
  }
</style>
