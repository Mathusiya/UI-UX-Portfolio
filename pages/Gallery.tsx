import React, { useState } from 'react';
import { GalleryItem } from '../components/GalleryItem';
import { Chip } from '../components/Chip';

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  const categories = ['All', 'Blog Covers', 'Webinar Covers', 'Social', 'YouTube', 'Events', 'Apps'];

  const galleryItems = [
    {
      id: 1,
      title: 'MindMap AI Blog Cover - AI Tips',
      category: 'Blog Covers',
      image: 'https://images.unsplash.com/photo-1584806669914-f996b7e53dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwY292ZXIlMjBkZXNpZ258ZW58MXx8fHwxNzYxODE4Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 2,
      title: 'Halloween 2024 Special Banner',
      category: 'Events',
      image: 'https://images.unsplash.com/photo-1696075513127-ec76e3048804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWxsb3dlZW4lMjBkZXNpZ24lMjBwb3N0ZXJ8ZW58MXx8fHwxNzYxODIyNjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 3,
      title: 'Webinar: Future of Mind Mapping',
      category: 'Webinar Covers',
      image: 'https://images.unsplash.com/photo-1761523127604-abd851d84c30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJpbmFyJTIwZXZlbnQlMjBiYW5uZXJ8ZW58MXx8fHwxNzYxODIyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 4,
      title: 'Social Media Campaign - Productivity Tips',
      category: 'Social',
      image: 'https://images.unsplash.com/photo-1759215524484-89c8d7ae28f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBkZXNpZ258ZW58MXx8fHwxNzYxNzIyODk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 5,
      title: 'YouTube Thumbnail - Tutorial Series',
      category: 'YouTube',
      image: 'https://images.unsplash.com/photo-1684910501147-9ad8052a42bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0dWJlJTIwdGh1bWJuYWlsJTIwZGVzaWdufGVufDF8fHx8MTc2MTc0MDcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 6,
      title: 'MindMap AI iOS App Icon',
      category: 'Apps',
      image: 'https://images.unsplash.com/photo-1663153203126-08bbadc178ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBpY29uJTIwZGVzaWdufGVufDF8fHx8MTc2MTc0MDE0MXww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-08'
    },
    {
      id: 7,
      title: 'YGC 2-Year Celebration Banner',
      category: 'Events',
      image: 'https://images.unsplash.com/photo-1760450913009-444f0012c059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJhdGlvbiUyMGJhbm5lciUyMGV2ZW50fGVufDF8fHx8MTc2MTgyMjYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 8,
      title: 'Business Card & Brochure Design',
      category: 'Events',
      image: 'https://images.unsplash.com/photo-1579642984744-4dd0fe83c38c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmQlMjBicm9jaHVyZXxlbnwxfHx8fDE3NjE4MjI2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-08'
    },
    {
      id: 9,
      title: 'Blog Cover - Design Systems',
      category: 'Blog Covers',
      image: 'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 10,
      title: 'Webinar: Collaboration Tools',
      category: 'Webinar Covers',
      image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE4MjI0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 11,
      title: 'LinkedIn Post - Remote Work',
      category: 'Social',
      image: 'https://images.unsplash.com/photo-1675119715594-30fde4bd3dbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwZGVzaWdufGVufDF8fHx8MTc2MTgxODY5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 12,
      title: 'YouTube Playlist Cover - Learning',
      category: 'YouTube',
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjB1aXxlbnwxfHx8fDE3NjE4MjIzODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 13,
      title: 'Android Feature Graphic',
      category: 'Apps',
      image: 'https://images.unsplash.com/photo-1649442746245-f51f4b76963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwcmVkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzYxODE4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-08'
    },
    {
      id: 14,
      title: 'Badge Design Collection',
      category: 'Apps',
      image: 'https://images.unsplash.com/photo-1663153203126-08bbadc178ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBpY29uJTIwZGVzaWdufGVufDF8fHx8MTc2MTc0MDE0MXww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    },
    {
      id: 15,
      title: 'Blog Cover - UX Research',
      category: 'Blog Covers',
      image: 'https://images.unsplash.com/photo-1584806669914-f996b7e53dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwY292ZXIlMjBkZXNpZ258ZW58MXx8fHwxNzYxODE4Njk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-10'
    },
    {
      id: 16,
      title: 'Event Banner - Tech Conference',
      category: 'Events',
      image: 'https://images.unsplash.com/photo-1760450913009-444f0012c059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJhdGlvbiUyMGJhbm5lciUyMGV2ZW50fGVufDF8fHx8MTc2MTgyMjYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '2024-09'
    }
  ];

  const filteredItems = galleryItems.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'recent') {
      return b.date.localeCompare(a.date);
    }
    // Popular could be based on views/likes in real implementation
    return b.id - a.id;
  });

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-32 bg-gradient-to-br from-[var(--surface)] to-white relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-mesh)' }}></div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full shadow-lg">
              <span className="text-caption text-[var(--primary)]">Gallery</span>
            </div>
            <h1 className="text-h1 gradient-text">Design Showcase</h1>
            <p className="text-h3 text-[var(--muted)] leading-relaxed">
              A curated collection of design work spanning blog covers, webinar graphics, 
              social media content, YouTube thumbnails, event materials, and app assets.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 border-b border-[var(--border)] sticky top-20 glass z-40 shadow-lg">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            {/* Category Filter */}
            <div className="space-y-4 flex-1">
              <h3 className="text-caption uppercase tracking-wider text-[var(--muted)]">Categories</h3>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <Chip
                    key={category}
                    selected={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Chip>
                ))}
              </div>
            </div>

            {/* Sort Filter */}
            <div className="space-y-4">
              <h3 className="text-caption uppercase tracking-wider text-[var(--muted)]">Sort By</h3>
              <div className="flex gap-3">
                <Chip
                  selected={sortBy === 'recent'}
                  onClick={() => setSortBy('recent')}
                >
                  Recent
                </Chip>
                <Chip
                  selected={sortBy === 'popular'}
                  onClick={() => setSortBy('popular')}
                >
                  Popular
                </Chip>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedItems.map((item) => (
              <GalleryItem
                key={item.id}
                image={item.image}
                title={item.title}
                category={item.category}
              />
            ))}
          </div>

          {sortedItems.length === 0 && (
            <div className="text-center py-32">
              <p className="text-h3 text-[var(--muted)]">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center space-y-16">
            <div className="space-y-6">
              <h2 className="text-h1">Gallery Statistics</h2>
              <p className="text-h3 text-white/80 max-w-2xl mx-auto">
                A snapshot of the design work produced across different categories
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
              {categories.filter(c => c !== 'All').map((category) => {
                const count = galleryItems.filter(item => item.category === category).length;
                return (
                  <div key={category} className="space-y-4 group">
                    <div className="text-h1 text-white group-hover:scale-110 transition-transform">{count}</div>
                    <div className="text-body text-white/80">{category}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}