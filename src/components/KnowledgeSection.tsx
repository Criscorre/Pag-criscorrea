import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';
import {
  CONTENT_TOPICS,
  KNOWLEDGE_POSTS,
  type ContentTopic,
} from '../data/siteData';
import { Reveal } from './Reveal';

export function KnowledgeSection() {
  const [selectedTopic, setSelectedTopic] = useState<'Todos' | ContentTopic>('Todos');

  const filteredPosts =
    selectedTopic === 'Todos'
      ? KNOWLEDGE_POSTS
      : KNOWLEDGE_POSTS.filter((post) => post.topic === selectedTopic);

  return (
    <section id="contenido" className="section-dark tech-grid-bg section-pad">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow dark">Contenido y conocimiento</span>
            <h2 className="section-title">Aprender, aplicar y compartir.</h2>
            <p className="section-lead" style={{ color: '#cdd6df' }}>
              Publicaciones, artículos y reflexiones en LinkedIn e Instagram sobre ecommerce,
              transformación digital, operaciones, inteligencia artificial, automatización y
              desarrollo profesional.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filtrar contenidos por temática">
            {CONTENT_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={selectedTopic === topic}
                className={`filter-pill filter-pill-dark${
                  selectedTopic === topic ? ' active' : ''
                }`}
                onClick={() => setSelectedTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="content-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="post-card">
                <div>
                  <div className="post-meta-row">
                    <span
                      className="post-platform"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
                    >
                      {post.platform === 'LinkedIn' ? (
                        <LinkedinIcon size={14} color="#DBFE01" />
                      ) : (
                        <InstagramIcon size={14} color="#DBFE01" />
                      )}
                      {post.platform}
                    </span>
                    <span className="post-topic">{post.topic}</span>
                  </div>

                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>
                </div>

                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-link"
                >
                  <span>{post.formatLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
